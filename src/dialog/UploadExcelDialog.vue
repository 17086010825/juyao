<!--
 * @Description: 简单Excel导入弹窗
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-12 11:16:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 21:36:02
-->
<script setup lang="ts">
import { ElMessage, FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import { downloadExcel } from '@/utils/utils'
import useUpload from '@/hook/useUpload'
import * as api from '@/api/personnel'

const { token, action } = useUpload()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // dialog标题
  title: {
    type: String,
    required: true,
  },
  // 导出的excel名称
  excelName: {
    type: String,
    required: true,
  },
  // 导出函数(export.ts中需要先定义导出函数)
  exportFn: {
    type: String,
    required: true,
  },
  // 导入Excel url
  exportInUrl: {
    type: String,
    required: true,
  },
  // 描述信息
  tipInfo: {
    type: String,
    default: '请先下载模板,然后将对应信息复制到模板中,最后导入系统进行上传',
  },
  // 上传文件label展示信息行
  fileLabel: {
    type: String,
    default: '模板',
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  fileList: [],
})

function successHandle(res: any) {
  if (res.code === 200) {
    ElMessage.success('操作成功!')
    emits('submit')
  } else {
    ElMessage.error(res.message || '导入失败,请稍后重试!')
  }
}

const handleClose = () => {
  emits('close')
}
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="handleClose"
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <div class="tip-info">
          <span>{{ tipInfo }}</span>
          <el-button
            link
            type="primary"
            @click="downloadExcel(exportFn, excelName)"
            >下载模板</el-button
          >
        </div>

        <el-form-item
          label-width="0"
          prop="lookUrl"
          :rules="[
            {
              required: false,
              message: '请上传文件',
              trigger: 'blur',
            },
          ]"
        >
          <FileUpload
            title="选择文件"
            uploadName="file"
            file-type=""
            :diySrc="exportInUrl"
            :fileList="formState.fileList"
            accept="application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,application/vnd.ms-excel.sheet.macroEnabled.12"
            :multiple="false"
            :limit="1"
            tip=""
            class="h-32px"
            @success="successHandle"
          />
        </el-form-item>
      </el-form>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.tip-info {
  padding-bottom: 20px;
  color: #ff5722;
}
:deep(.el-dialog__body) {
  padding-top: 10px;
}
</style>
