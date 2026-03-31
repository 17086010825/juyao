<!--
 * @Description: 授权需求类型
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-25 11:17:51
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-25 13:43:13
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import { isLoading as loading } from '@/utils/http'

const { enumMap, closeAuthorizationDialog, requestArchivesAuthorization, requestUpdateArchivesAuthorization } =
  useArchivesStore()
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.AuthorizationForm>({
  needTypes: [] as number[],
  version: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestUpdateArchivesAuthorization(props.id, formState)
    }
  })
}

const mergeFormData = async () => {
  const data = await requestArchivesAuthorization(props.id)
  Object.assign(formState, data)
}

watchEffect(() => {
  if (props.id) {
    mergeFormData()
  }
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="660px"
      title="授权需求类型"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeAuthorizationDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="110px" class="jy-form" :model="formState">
        <el-form-item
          label="授权需求类型"
          prop="needTypes"
          :rules="[
            {
              required: true,
              message: '请至少选择一项授权需求类型',
              trigger: 'blur',
            },
          ]"
        >
          <el-checkbox-group v-model="formState.needTypes">
            <el-checkbox v-for="item in enumMap['NeedTypeEnum']" :key="item.code" :label="item.code">{{
              item.label
            }}</el-checkbox>
          </el-checkbox-group>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeAuthorizationDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
