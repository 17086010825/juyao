<!--
 * @Description: 上传证明材料
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-24 10:32:10
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-08 14:15:18
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
import { isLoading as loading } from '@/utils/http'
import useUpload from '@/hook/useUpload'

const { token, action } = useUpload()
const { enumMap, closeUploadProveDialog, requestSaveArchivesProve } = useEditArchivesStore()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.UploadProveDialogForm>({
  // 材料id
  proveId: null,
  // 材料类型
  evidenceType: null,
  // 标题
  evidenceTitle: null,
  // 图片路径
  evidenceFilePath: null,
  imgList: [] as string[],
  // 版本号
  version: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveArchivesProve(props.id, formState, emits)
    }
  })
}

const handleUpload = (imgList: string[]) => {
  formState.imgList = imgList
}

watch(
  () => formState.imgList,
  (nVal) => {
    formState.evidenceFilePath = nVal[0] || ''
  }
)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="580px"
      title="上传材料"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeUploadProveDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="110px" class="jy-form" :model="formState">
        <el-form-item
          label="材料类型"
          prop="evidenceType"
          :rules="[
            {
              required: true,
              message: '请选择材料类型',
              trigger: 'change',
            },
          ]"
        >
          <el-select v-model="formState.evidenceType" placeholder="请选择材料类型" class="jy-el-select">
            <el-option
              v-for="item in enumMap['StaffScienceTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>

        <el-form-item
          label="标题"
          prop="evidenceTitle"
          :rules="[
            {
              required: true,
              message: '请输入标题',
              trigger: 'blur',
            },
          ]"
        >
          <el-input v-model="formState.evidenceTitle" placeholder="请输入标题" />
        </el-form-item>

        <el-form-item
          label="图片"
          prop="evidenceFilePath"
          :rules="[
            {
              required: true,
              message: '请上传图片',
              trigger: 'change',
            },
          ]"
        >
          <ImageUpload
            file-type="user"
            :action="action"
            :token="token"
            :img-list="formState.imgList"
            :width="140"
            :height="120"
            :max="1"
            max-size-unit="M"
            suggest-size-label="建议尺寸：150px * 150px"
            :max-size="2"
            @upload="handleUpload"
          />
          <!-- <span class="upload-tip">支持扩展名:.jpg.png 文件大小：2M已内,建议尺寸：150px * 150px</span> -->
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeUploadProveDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
