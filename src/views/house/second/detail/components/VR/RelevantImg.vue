<!--
 * @Description: 相关图片
 * @Date: 2023-01-17 14:36:25
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-24 08:58:05
 * @FilePath: \juyao-business\src\views\house\second\detail\components\VR\RelevantImg.vue
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/house/second/detail'
import TitleBar from '@/components/TitleBar/index.vue'
import { useVRStore } from '@/views/house/second/detail/store/useVRStore'

const { moreLoad, VRImgState } = useVRStore()
const props = defineProps({
  id: String, //房源id
  code: String, //房源code
})
const emit = defineEmits(['upload', 'relevantList'])
const imgList = ref([])
const loading = ref(false)

// 获相关图片列表
const relevantList = async () => {
  loading.value = true
  const res: any = await api.relevantList(props.id).catch(() => {
    loading.value = false
  })
  imgList.value = res.data
  imgList.value.forEach((i) => {
    i.url = i.imageUrl
    i.checked = false
  })
  loading.value = false
}

// 获取选中数据
const checkedList = computed(() => {
  return imgList.value.filter((i) => i.checked === true)
})
// 全选
const selectAll = () => {
  if (checkedList.value.length === imgList.value.length) {
    imgList.value.forEach((e) => {
      e.checked = false
    })
  } else {
    imgList.value.forEach((e) => {
      e.checked = true
    })
  }
}
//清空选中checkBox
const imgCheckbox = () => {
  imgList.value.forEach((i) => {
    i.checked = false
  })
}
// 删除
const deleteImg = (type, row) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then((res: any) => {
    let idList = []
    checkedList.value.forEach((i) => {
      idList.push(i.id)
    })
    idList = type === 'more' ? idList : [row.id]
    api
      .relevantDelete({ secondId: props.id, idList })
      .then((res) => {
        ElMessage.success('删除成功')
        relevantList()
        imgCheckbox()
      })
      .catch(() => {
        imgCheckbox()
      })
  })
}

// 下载
const uploadImg = () => {
  moreLoad(checkedList.value, '相关图片', false)
  imgCheckbox()
}

defineExpose({
  relevantList,
})

relevantList()
</script>
<template>
  <div v-loading="loading" class="house-img">
    <TitleBar>
      <template #title>相关照片</template>
    </TitleBar>
    <div class="btn-box">
      <div class="left">
        <el-button
          type="primary"
          v-auth="[VRImgState.buttonAuth.relevantImageButton, PERM.uploadImage]"
          @click="emit('upload')"
          >上传</el-button
        >
      </div>
      <div class="right">
        <el-button type="primary" @click="selectAll">{{
          checkedList.length === imgList.length ? '取消全选' : '全选'
        }}</el-button>
        <el-button
          v-auth="[VRImgState.buttonAuth.relevantImageButton, PERM.download]"
          type="primary"
          :disabled="!checkedList.length"
          @click="uploadImg"
          >下载</el-button
        >
        <el-button
          v-auth="[VRImgState.buttonAuth.relevantImageButton, PERM.delete]"
          type="primary"
          :disabled="!checkedList.length"
          @click="deleteImg('more', {})"
          >删除</el-button
        >
      </div>
    </div>
    <div class="img-box">
      <ImageViewer :img-list="imgList" width="230" height="160">
        <template #hover="{ row }">
          <span
            v-auth="[row.butPcPerm, PERM.delete]"
            @click="deleteImg('single', row)"
            >删除
          </span>
        </template>
        <template #footer="{ row }">
          <div class="img-footer">
            <div class="info">
              <span class="village">{{ row.imageDeptName }}</span>
              <span>{{ row.imageUserNick }}</span>
            </div>
            <div class="checkbox">
              <div>
                <el-checkbox v-model="row.checked">
                  {{ row.imageTypeName }}
                </el-checkbox>
              </div>
              <span>{{ row.pictureTime || '-' }}</span>
            </div>
          </div>
        </template>
      </ImageViewer>
    </div>
  </div>
</template>
<style lang="scss" scoped>
.house-img {
  margin-top: 23px;
  .btn-box {
    display: flex;
    justify-content: space-between;
  }
  .img-box {
    margin-top: 18px;
    .img-footer {
      position: absolute;
      bottom: 0;
      background: rgba(0, 0, 0, 0.5);
      color: #fff;
      padding: 15px 10px;
      font-size: 10px;
      width: 100%;
      z-index: 99;
      .info {
        text-align: right;
        .village {
          margin-right: 10px;
        }
      }
      .checkbox {
        display: flex;
        align-items: center;
        justify-content: space-between;
        .location_icon {
          display: inline-block;
          width: 15px;
          height: 15px;
          background: url('@/assets/location_success.png');
          background-size: 100%;
          position: absolute;
          top: 18px;
          left: 9px;
        }
      }
    }
    .feng {
      position: absolute;
      right: 0;
      top: 0;
      width: 50px;
      height: 50px;
    }
    .hiden {
      position: absolute;
      left: 0;
      top: 0;
      width: 70px;
      height: 30px;
    }
  }
}
:deep(.el-button--primary) {
  background: #3370ff;
  border: none;
}
:deep(.is-plain) {
  border: 1px solid #3370ff;
  background: #fff;
  color: #3370ff;
}
:deep(.el-checkbox__input.is-checked + .el-checkbox__label) {
  color: #fff;
}
:deep(.el-checkbox__label) {
  color: #fff;
}
:deep(.el-checkbox) {
  height: auto;
}
:deep(.image-view-item) {
  border-radius: 5px;
}
</style>
