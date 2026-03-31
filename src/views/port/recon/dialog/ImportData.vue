<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 10:48:04
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-15 13:50:52
 * @FilePath: \juyao-platform\src\views\port\recon\dialog\ImportData.vue
 * @Description: 导入数据
-->
<script lang="ts" setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { useDialog } from '../hooks'
import { detailStatus } from '@/api/port'
import type { UploadProps, UploadUserFile } from 'element-plus'
const props = defineProps({
  rejectId: {
    type: [Number, String],
    default: '',
    file: '',
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const state = reactive({
  visible: true,
  fileList: [],
})

const onCancel = () => {
  emit('onCancel')
}
const submitReject = () => {
  emit('onCancel')
}

const uploadFile = (e) => {
  console.log(e.target.files)
  state.file = e.target.files[0].name
}
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onCancel" title="导入数据" width="500px">
    <!-- TODO:上传文件组件未开发？ -->
    <div class="upload">
      <el-input v-model="state.file" disabled placeholder="限制文件.xls" />
      <div class="upload-btn">
        <label
          :for="'uploadInput'"
          class="el-button file-btn el-button--primary el-button--medium"
          style="display: flex; align-items: center"
          >{{ '去选择' }}</label
        >
        <input
          :id="'uploadInput'"
          ref="uploadInput"
          accept=".xls"
          type="file"
          class="el-upload__input"
          @change="uploadFile"
        />
      </div>
    </div>

    <template #footer>
      <el-button @click="onCancel()">取 消</el-button>
      <el-button type="primary" @click="submitReject">确 定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.upload {
  display: flex;
  .upload-btn {
    width: 100px;
    margin-left: 20px;
  }
}
</style>
