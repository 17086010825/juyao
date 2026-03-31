<!--
 * @Author: bowen
 * @Date: 2022-10-26 13:18:44
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-06 14:44:26
 * @Description: file content
-->
<script setup lang="ts">
import type { UploadInstance, UploadProps } from 'element-plus'
import { ElMessage, UploadFile, UploadFiles } from 'element-plus'
import uploadPng from '@/assets/upload.png'
import { getHttpPrefixUrl, getToken } from '@/utils/auth'

const emits = defineEmits(['upload'])

const uploadRef = ref<UploadInstance>()
const baseUrl = getHttpPrefixUrl()
const token = getToken()

const submitUpload = () => {
  uploadRef.value!.submit()
}

const handleSuccess = (response: any) => {
  if (response?.code === 200) {
    emits('upload', response.data)
  } else {
    console.warn(response)
  }
}
const handleBeforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
  if (rawFile.type === 'application/pdf') {
    return true
  } else {
    ElMessage.error('必须上传pdf类型!')
    return false
  }
}
defineExpose({
  upload: submitUpload,
})
</script>

<template>
  <el-upload
    ref="uploadRef"
    drag
    class="upload-block"
    :action="baseUrl + '/commons/files/fileUploadMore'"
    :headers="{
      Authorization: `Bearer ${token}`,
      deviceType: 'pc',
    }"
    name="files"
    :data="{
      fileType: 'house_new',
    }"
    accept="application/pdf"
    :before-upload="handleBeforeUpload"
    @success="handleSuccess"
  >
    <div style="width: 300px">
      <el-icon class="el-icon--upload" size="128px">
        <img :src="uploadPng" />
      </el-icon>
      <div class="el-upload__text">拖拽至此 <em>点击上传</em></div>
    </div>
  </el-upload>
</template>
