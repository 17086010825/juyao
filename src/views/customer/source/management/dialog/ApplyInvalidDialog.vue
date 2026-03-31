<!--
 * @Description:买新房-申请无效
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 19:45:50
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 14:34:40
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import useApplyInvalidDialog from '@/views/customer/source/management/hook/newDetail/useApplyInvalidDialog'
import { isLoading as loading } from '@/utils/http'

const { enumMap, initEnums, closeApplyInvalidDialog, requestSaveApplyInvalid } = useApplyInvalidDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 版本号
  version: {
    type: Number,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.ApplyInvalidDialogForm>({
  guestId: props.guestId,
  version: props.version,
  invalidType: null,
  invalidRemark: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSaveApplyInvalid(formState, emits)
    }
  })
}

initEnums()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="申请无效"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeApplyInvalidDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="无效原因"
          prop="invalidType"
          :rules="[
            {
              required: true,
              message: '请选择无效原因',
              trigger: 'change',
            },
          ]"
        >
          <el-select v-model="formState.invalidType" placeholder="请选择无效原因" filterable class="jy-el-select">
            <el-option
              v-for="item in enumMap['InPondInvalidTypeEnum']"
              :key="item.code"
              :label="item.label"
              :value="item.code"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="说明"
          prop="invalidRemark"
          :rules="[
            {
              required: false,
              min: 1,
              max: 1000,
              trigger: 'change',
              message: '1~1000个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.invalidRemark"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="1000"
            placeholder="请详细说明无效原因"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeApplyInvalidDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
