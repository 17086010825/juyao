<!--
 * @Description: 转入装修
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 09:30:06
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 13:51:41
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import useTransferFitmentDialog from '@/views/customer/source/management/hook/newDetail/useTransferFitmentDialog'
import { isLoading as loading } from '@/utils/http'

const { closeTransferFitmentDialog, requestSaveTransferFitment } = useTransferFitmentDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.TransferFinancialDialogForm>({
  guestId: props.guestId,
  receiverId: null,
  receiverIds: [],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      requestSaveTransferFitment(formState, emits)
    }
  })
}

watch(
  () => formState.receiverIds,
  (nVal) => {
    formState.receiverId = nVal?.length > 0 ? nVal[nVal.length - 1] : null
  }
)
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="转入装修"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeTransferFitmentDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="装修经纪人"
          prop="receiverIds"
          :rules="[
            {
              required: true,
              message: '请选择装修经纪人',
              trigger: 'change',
            },
          ]"
        >
          <PeopleSearch ref="peopleSearchRef" v-model="formState.receiverIds" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeTransferFitmentDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
