<!--
 * @Description: 楼盘字典纠错新增 FIXME:弃用
 * @Date: 2023-02-10 15:13:42
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-10 20:30:36
 * @FilePath: \juyao-platform\src\views\house\errorCorrection\components\AddDialog.vue
-->
<script lang="ts" setup>
import VideoUpload from '@/components/ReUpload/VideoUpload.vue'
import openTung from '@/hook/useOpenTung'
import { houseErrorCorrections } from '../../../../api/house/otherApi'
import CheckTungDialog from '@/views/customer/source/newHouse/dialog/CheckTungDialog.vue'
const props = defineProps({
  type: String, //弹窗类型
  data: {
    // 反显信息
    type: Object,
    default: () => {
      return {}
    },
  },
})
const emit = defineEmits(['onCancel'])
const state = reactive({
  visible: true,
  title: props.type === 'edit' ? '修改楼盘纠错' : '新增楼盘纠错',
  form: {
    nameVillage: '',
    tungName: '',
    unitName: '',
    houseName: '',
    details: '',
    imgList: [],
    videoUrl: '',
  },
})
// 合同图片
const handleUpload = (e) => {
  console.log('🚀 ~ file: AddDialog.vue:34 ~ e', e)
  state.form.imgList = e
}

// 获取视频地址
const getVideoUrl = (url) => {
  console.log('🚀 ~ file: AddDialog.vue:42 ~ getVideoUrl ~ url', url)
  state.form.videoUrl = url
}
// 提交
const onSubmit = () => {
  console.log(123)
}
const onCancel = () => {
  emit('onCancel')
}

watch(
  // 校验是否开启座栋
  () => state.form.nameVillage,
  (nVal) => {
    console.log('🚀 ~ file: AddDialog.vue:57 ~ nVal', nVal)
    const len = nVal.length
    console.log('-----------', openTung(nVal[len - 1]))
  }
)
</script>
<template>
  <el-dialog v-model="state.visible" :title="state.title" width="900px" :before-close="onCancel">
    <el-form ref="ruleFormRef" :model="state.form" label-width="120px">
      <el-row>
        <el-span :span="12">
          <el-form-item
            label="小区名称"
            prop="nameVillage"
            :rules="[{ required: true, message: '请输入小区名称', trigger: 'blur' }]"
          >
            <ReCascader v-model="state.form.nameVillage" />
          </el-form-item>
        </el-span>
        <el-span :span="12">
          <el-form-item label="座栋号">
            <div class="room-box">
              <el-input v-model="state.form.tungName" v-number="1" style="width: 120px">
                <template #append>栋</template>
              </el-input>
              <el-input v-model="state.form.unitName" v-number="1" style="width: 120px">
                <template #append>单元</template>
              </el-input>
              <el-input v-model="state.form.houseName" v-number="1" style="width: 120px">
                <template #append>房号</template>
              </el-input>
            </div>
          </el-form-item>
        </el-span>
      </el-row>
      <el-form-item label="">
        <div class="text-tips">
          如果找不到您要录的小区，可点击
          <span class="click">"手动添加小区"</span>
          完成录入
        </div>
      </el-form-item>
      <el-form-item
        label="详情说明"
        prop="details"
        :rules="[{ required: true, message: '请输入详情', trigger: 'blur' }]"
      >
        <el-input v-model="state.form.details" type="textarea" />
      </el-form-item>
      <el-form-item label="图片上传:" prop="imgListForm" label-width="120px">
        <ImageUpload file-type="house_new" :img-list="state.form.imgList" :max="9" @upload="handleUpload" />
      </el-form-item>
      <el-form-item label="视频上传:" prop="imgListForm" label-width="120px">
        <VideoUpload :url="state.form.videoUrl" @getVideoUrl="getVideoUrl" />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit"> 确定 </el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.room-box {
  display: flex;
}
.text-tips {
  background: rgb(247, 229, 229);
  padding: 0 8px;
  .click {
    color: rgb(22, 132, 252);
    cursor: pointer;
  }
}
</style>
