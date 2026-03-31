<!--
 * @Description: 交款审核-对账失败
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 14:02:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 16:40:46
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as VerifyType from '@/views/personnel/penalty/paymentVerify/types'
import { isLoading as loading } from '@/utils/http'
import useReconciliationFailDialog from '@/views/personnel/penalty/paymentVerify/hook/useReconciliationFailDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 审核id
  listId: {
    type: String,
    default: null,
  },
  // 版本号
  version: {
    type: Number,
    default: 0,
  },
  // 交款单编号
  code: {
    type: String,
    default: null,
  },
  // 金额
  amount: {
    type: [String, Number],
    default: null,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<VerifyType.ReconciliationFailForm>({
  id: props.listId,
  version: props.version,
  failReason: null,
})

const { submitForm, closeReconciliationFailDialog } =
  useReconciliationFailDialog(props, formState)
</script>

<template>
  <div class="reconciliation-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="对账失败"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeReconciliationFailDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item label="交款单编号">{{ code }}</el-form-item>
        <el-form-item label="金额"> {{ amount }}元 </el-form-item>
        <el-form-item
          label="失败原因"
          prop="failReason"
          :rules="[
            {
              required: true,
              min: 1,
              max: 200,
              trigger: 'change',
              message: '1~100个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.failReason"
            type="textarea"
            :autosize="{ minRows: 2, maxRows: 4 }"
            show-word-limit
            maxlength="100"
            placeholder="请输入失败原因"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeReconciliationFailDialog(emits)"
            >取消</el-button
          >
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef, emits)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0;
  padding-bottom: 0;
}
</style>
