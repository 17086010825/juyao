<!--
 * @Description: 交款审核-对账成功
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 14:02:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 16:00:21
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as VerifyType from '@/views/personnel/penalty/paymentVerify/types'
import { isLoading as loading } from '@/utils/http'
import useReconciliationSuccessDialog from '@/views/personnel/penalty/paymentVerify/hook/useReconciliationSuccessDialog'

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
  // 交款编号
  code: {
    type: String,
    default: null,
  },
  // 交款金额
  amount: {
    type: [String, Number],
    default: null,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<VerifyType.ReconciliationForm>({
  id: props.listId,
  version: props.version,
})

const { submitForm, closeReconciliationDialog } =
  useReconciliationSuccessDialog(props, formState)
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="对账成功"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeReconciliationDialog(emits)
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
        <el-form-item label="交款单编号">
          {{ code }}
        </el-form-item>
        <el-form-item label="金额" prop="BBBBB">{{ amount }}元 </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeReconciliationDialog(emits)">取消</el-button>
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
