<!--
 * @Description: 新增配置项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-27 16:16:51
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-11 09:09:40
-->
<script setup lang="ts">
import { leftAssign } from '@hz_org/utils'
import type { FormInstance } from 'element-plus'
import { useColumnsStore } from '@/views/backmanagement/columns/store/columnsStore'
import { isLoading as loading } from '@/utils/http'

const { closeAddColumnsDialog, requestAddColumns } = useColumnsStore()

const ruleFormRef = ref<FormInstance>()
const state = reactive({
  formData: {
    fieldName: null,
    fieldLabel: null,
    ord: 1,
    width: 100,
    enable: 1,
    required: 0,
  },
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      requestAddColumns(state.formData)
    }
  })
}
</script>

<template>
  <el-dialog
    :model-value="true"
    draggable
    width="760px"
    title="新增配置项"
    :destroy-on-close="true"
    :close-on-click-modal="false"
    :close-on-press-escape="false"
    :before-close="closeAddColumnsDialog"
  >
    <el-form ref="ruleFormRef" status-icon label-width="120px" class="jy-el-inline-form" :model="state.formData">
      <el-form-item label="数据库字段" prop="fieldName" :rules="[{ required: true, message: '请输入' }]">
        <el-input v-model.trim="state.formData.fieldName" placeholder="对应数据库字段" />
      </el-form-item>
      <el-form-item label="字段名称" prop="fieldLabel" :rules="[{ required: true, message: '请输入' }]">
        <el-input v-model.trim="state.formData.fieldLabel" placeholder="字段名称" />
      </el-form-item>
      <el-form-item label="顺序位置" prop="ord" :rules="[{ required: true, message: '请输入顺序位置' }]">
        <el-input-number v-model="state.formData.ord" :step="1" />
      </el-form-item>
      <el-form-item label="列宽" prop="width" :rules="[{ required: true, message: '请输入列宽' }]">
        <el-input-number v-model="state.formData.width" :step="10" />
      </el-form-item>
      <el-form-item label="是否启用" prop="enable" :rules="[{ required: true, message: '请输入列宽' }]">
        <el-radio-group v-model="state.formData.enable" class="radio-group">
          <el-radio :label="1" size="large">启用</el-radio>
          <el-radio :label="0" size="large">禁用</el-radio>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="是否必选" prop="required" :rules="[{ required: true, message: '请输入列宽' }]">
        <el-radio-group v-model="state.formData.required" class="radio-group">
          <el-radio :label="1" size="large">必选</el-radio>
          <el-radio :label="0" size="large">非必选</el-radio>
        </el-radio-group>
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="closeAddColumnsDialog">取消</el-button>
        <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
:deep(.el-input-number) {
  width: 240px;
}
</style>
