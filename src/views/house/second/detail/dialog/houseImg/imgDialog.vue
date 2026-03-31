<!--
 * @Description: 上传图片
 * @Date: 2023-01-17 10:38:46
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-22 08:52:08
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\houseImg\imgDialog.vue
-->
<script lang="ts" setup>
import OSS from 'ali-oss'
import { ElMessage } from 'element-plus'
import { commonOssUploadAddress, commonUploadImage } from '@/api/common'
import * as api from '@/api/house/second/detail'
import useEnum from '@/hook/useEnum'
import HouseUploadImg from '@/views/house/second/detail/components/VR/HouseUploadImg.vue'
const props = defineProps({
  type: String,
  title: String,
  id: String, //房源id
  code: String, //房源编号
  houseTypeList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const emit = defineEmits(['onCancel', 'cancelTips', 'onSubmit', 'refresh'])
const { enumMap, initEnum } = useEnum()
const ruleFormRef = ref()
const state = reactive({
  visible: true,
  imgList: [], //展示的图片数组
  type: '',
  listImage: [], //提交的图片数组
})
const client = new OSS({
  region: 'oss-cn-hangzhou',
  accessKeyId: 'LTAI5tSZpXVVr3VCcTPxamXH',
  accessKeySecret: 'BTCyacFFA9nykKG3YC22eElGz8ewlu',
  bucket: 'hzfc-test',
})

watchEffect(() => {
  if (props.title === '修改房屋图片类型') {
    state.listImage = props.houseTypeList
  }
})
//获取dialog类型
const dialogType = computed(() => {
  let type = 0
  switch (props.title) {
    case '上传房屋图片':
      type = 1
      break
    case '修改房屋图片类型':
      type = 2
      break
    case '上传相关图片':
      type = 3
  }
  return type
})

/*  获取图片地址 */
const getImg = async (imgList) => {
  // 1.获取图片上传路径
  const address = await getOssImgAddress(props.type)
  // 2.上传oss
  const uploadUrls = await uploadFileWithOss(address, imgList)
  const res = await commonUploadImage(props.type, uploadUrls)
  state.listImage = []
  state.imgList = [...state.imgList, ...res.data]
  state.imgList.forEach((i) => {
    const obj = {
      imageUrl: i,
      imageType: null,
      secondId: props.id,
      codeDeal: props.code,
    }
    state.listImage.push(obj)
  })

  const format = (percentage) =>
    percentage === 100 ? 'Full' : `${percentage}%`
}

/* 获取oss实际存储地址 */
const getOssImgAddress = async (fileType) => {
  const res = await commonOssUploadAddress(fileType)
  return res.data || ''
}

/* oss上传文件 */
const uploadFileWithOss = async (address, files) => {
  const uploadUrls = []
  for (const file of files) {
    try {
      // @ts-ignore
      const uploadPath = `${address}${file.name}`
      await client.put(uploadPath, file)
      uploadUrls.push(uploadPath)
    } catch {
      ElMessage.error('上传失败!')
    }
  }
  return uploadUrls
}
// 删除图片
const deleteImg = (index) => {
  state.listImage.splice(index, 1)
  state.imgList.splice(index, 1)
}
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = () => {
  subApi()
}
//根据类型获取提交接口
const subApi = () => {
  if (state.listImage.length === 0) {
    return ElMessage.error('请选择图片')
  }

  let check = false
  state.listImage.forEach((i) => {
    if (!i.imageType) {
      check = true
    }
  })
  if (check) {
    return ElMessage.error('请选择图片类型')
  }

  let request
  switch (dialogType.value) {
    case 1:
      request = api.houseSecondImagesUpload(props.id, {
        listImage: state.listImage,
      })
      break
    case 2:
      request = api.changeSecondImgType(props.id, {
        imageList: state.listImage,
      })
      break
    case 3:
      request = api.relevantSave(props.id, { listImage: state.listImage })
  }
  request.then((res) => {
    ElMessage.success('上传成功')
    emit('refresh')
    onCancel()
  })
}

initEnum()
</script>
<template>
  <el-dialog
    v-model="state.visible"
    :title="title"
    width="600px"
    :before-close="onCancel"
    :close-on-click-modal="false"
  >
    <HouseUploadImg
      v-if="state.imgList.length < 9 && !(dialogType === 2)"
      @get-img="getImg"
    />
    <div v-for="(item, index) in state.listImage" :key="index" class="show-img">
      <img class="up-img" :src="item.imageUrl" />
      <div>
        <el-select
          v-if="dialogType === 1 || dialogType === 2"
          v-model="item.imageType"
          class="m-2"
          placeholder="请选择图片类型"
        >
          <el-option
            v-for="item in enumMap['SecondImageTypeEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
        <el-select
          v-if="dialogType === 3"
          v-model="item.imageType"
          class="m-2"
          placeholder="请选择图片类型"
        >
          <el-option
            v-for="item in enumMap['RelevantImageTypeEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
        <el-progress :percentage="100" />
      </div>
      <span class="close-icon" @click="deleteImg(index)">x</span>
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 提交 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.show-img {
  padding: 10px;
  border: 1px solid #eee;
  margin-top: 10px;
  display: flex;
  position: relative;
  .up-img {
    width: 150px;
    height: 130px;
  }
  .close-icon {
    position: absolute;
    top: 10px;
    right: 15px;
    cursor: pointer;
  }
}
:deep(.el-progress) {
  margin-left: 10px;
}
</style>
