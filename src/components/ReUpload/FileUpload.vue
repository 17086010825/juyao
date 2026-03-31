<!--
 * @Description: 文件上传（除图片）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-06 11:39:59
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-17 15:40:03
-->
<script setup lang="ts">
import type { UploadProps, UploadUserFile } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import useUpload from '@/hook/useUpload'

const emits = defineEmits(['upload', 'success'])
const { token, fileAction, diyPath } = useUpload()
const props = defineProps({
  title: {
    default: '上传文件',
    type: String,
  },
  // 上传后端需要的module类型 http://192.168.0.2:7700/#/project/doc/jP81wzqA
  fileType: {
    required: true,
    type: String,
  },
  // 文件列表
  fileList: {
    type: Array as PropType<UploadUserFile[]>,
    default: () => [],
  },
  // 上传文件个数
  limit: {
    type: Number,
    default: 999,
  },
  // 接受文件类型
  accept: {
    type: String,
    required: true,
  },
  // 是否支持多选
  multiple: {
    type: Boolean,
    default: true,
  },
  // 文件大小，单位M
  size: {
    type: Number,
    default: 999,
  },
  // 文件类型以及大小描述
  tip: {
    type: String,
    default: 'rar/zip 2M以内.',
  },
  // 文件列表宽度
  fileWidth: {
    type: String,
    default: '300px',
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  diySrc: {
    type: String,
  },
  uploadName: {
    type: String,
    default: 'files',
  },
})

const fileListState = ref([])

const beforeUpload: UploadProps['beforeUpload'] = (rawFile) => {
  console.log('---------', rawFile, props.accept)
  // 限制文件格式
  if (!props.accept.includes(rawFile.type)) {
    ElMessage.error('文件格式不对,请重新选择文件上传!')
    return false
  }

  // 限制大小
  if (props.size !== 999 && rawFile.size / 1024 / 1024 > props.size) {
    ElMessage.error(`文件大小不能超过${props.size}M,请重新选择文件上传!`)
    return false
  }
  return true
}

const handleExceed: UploadProps['onExceed'] = (files, uploadFiles) => {
  ElMessage.error(`最大允许上传数量为${props.limit}, 请删除已有文件后在上传!`)
}

const handleChange = (uploadFile, uploadFiles) => {
  console.log('----into--------')
  const resultData = []
  uploadFiles.forEach((item) => {
    const urls = item?.response?.data || []
    resultData.push({ name: item.name, url: urls[0] })
  })

  emits('upload', resultData)
}

const handleRemove: UploadProps['onRemove'] = (uploadFile, uploadFiles) => {
  const resultData = []
  uploadFiles.forEach((item) => {
    const urls = item?.response?.data || []
    resultData.push({ name: item.name, url: urls[0] })
  })
  emits('upload', resultData)
}

const handleSuccess = (response) => {
  if (props.diySrc) {
    emits('success', response)
  }
}
watch(
  () => props.fileList,
  (nVal) => {
    fileListState.value = nVal || []
  },
)
</script>

<template>
  <div>
    <el-upload
      v-model:file-list="fileListState"
      class="file-upload-wrap"
      :class="disabled ? 'disabled-style' : ''"
      :action="diySrc ? diyPath(diySrc) : fileAction"
      :multiple="multiple"
      :limit="limit"
      :before-upload="beforeUpload"
      :name="uploadName"
      :accept="accept"
      :with-credentials="false"
      :data="{ fileType }"
      :headers="{
        Authorization: token,
      }"
      :on-exceed="handleExceed"
      :on-remove="handleRemove"
      :on-change="handleChange"
      :on-success="handleSuccess"
      :style="{ width: fileWidth }"
    >
      <el-button type="primary" :disabled="disabled">{{
        props.title
      }}</el-button>
      <template #tip>
        <div class="el-upload__tip">{{ tip }}</div>
      </template>
    </el-upload>
  </div>
</template>

<style lang="scss" scoped>
.el-upload__tip {
  color: #ff5722;
  padding-left: 4px;
}
.disabled-style {
  cursor: not-allowed;
  pointer-events: none;
}
</style>
