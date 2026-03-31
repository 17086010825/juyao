<!--
 * @Description: 修改交款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 10:16:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 14:16:07
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as PaymentType from '@/views/personnel/penalty/paymentHistory/types'
import { isLoading as loading } from '@/utils/http'
import useEditPaymentDialog from '@/views/personnel/penalty/paymentHistory/hook/useEditPaymentDialog'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 奖励id
  listId: {
    type: String,
    default: null,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<PaymentType.EditPaymentForm>({
  id: props.listId,
  userName: null,
  deptName: null,
  paymentBankId: null,
  paymentBankName: null,
  paymentNumber: null,
  paymentRemark: null,
  version: 0,
})

const { init, bankCardInfo, submitForm, closeEditPaymentDialog } =
  useEditPaymentDialog(props, formState)

const handleBankChange = (bankId) => {
  const bankList = bankCardInfo.value || []
  const findObj = bankList.find((v) => v.id === bankId)
  if (findObj.id) {
    formState.paymentBankName = findObj.bankMsg
  }
}

onMounted(() => {
  init()
})
</script>

<template>
  <div class="inventive-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="编辑交款"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeEditPaymentDialog(emits)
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
        <el-form-item label="交款人">
          <div>{{ formState.userName }} ({{ formState.deptName }})</div>
        </el-form-item>
        <el-form-item
          label="收款银行"
          prop="paymentBankId"
          :rules="[
            {
              required: true,
              message: '请选择收款银行',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.paymentBankId"
            placeholder="请选择收款银行"
            class="jy-el-select"
            @change="handleBankChange($event)"
          >
            <el-option
              v-for="item in bankCardInfo || []"
              :key="item.id"
              :label="item.bankMsg"
              :value="item.id"
            />
          </el-select>
        </el-form-item>
        <el-form-item
          label="请输入流水号"
          prop="paymentNumber"
          :rules="[
            {
              required: true,
              message: '请输入流水号',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.paymentNumber"
            v-number="2"
            placeholder="请输入流水号"
          />
        </el-form-item>
        <el-form-item
          label="备注"
          prop="paymentRemark"
          :rules="[
            {
              required: true,
              message: '请输入备注信息',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.paymentRemark"
            type="text"
            show-word-limit
            maxlength="50"
            placeholder="请输入备注信息"
            style="width: 100%"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeEditPaymentDialog(emits)">取消</el-button>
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

<style lang="scss" scoped></style>
