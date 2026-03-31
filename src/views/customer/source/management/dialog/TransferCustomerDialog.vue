<!--
 * @Description: 转移客源
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 09:43:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-03 15:32:38
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import useTransferFitmentDialog from '@/views/customer/source/management/hook/newDetail/useTransferCustomerDialog'
import { isLoading as loading } from '@/utils/http'
import { ElMessage } from 'element-plus'

const { closeTransferCustomerDialog, requestSaveBatchTransfer, requestSaveSingleTransfer } = useTransferFitmentDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 单个转移or批量转移
  type: {
    type: String as PropType<'single' | 'batch'>,
    required: true,
  },
  // 客源ids
  guestIds: {
    type: Array as PropType<string[]>,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.TransferCustomerDialogForm>({
  receiverId: null,
  receiverIds: [],
  guestList: props.guestIds as string[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      // 单个客源转移
      if (props.type === 'single') {
        requestSaveSingleTransfer(
          {
            receiverId: formState.receiverId,
            guestId: props.guestIds[0],
          },
          emits
        )
      }

      // 批量客源转移
      if (props.type === 'batch') {
        requestSaveBatchTransfer(
          {
            receiverId: formState.receiverId,
            guestIdList: props.guestIds || [],
          },
          emits
        )
      }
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
    <el-dialog :model-value="true" draggable width="460px" title="转移客源" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeTransferCustomerDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item label="经纪人" prop="receiverIds" :rules="[
          {
            required: true,
            message: '请选择经纪人',
            trigger: 'change',
          },
        ]">
          <PeopleSearch ref="peopleSearchRef" v-model="formState.receiverIds" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeTransferCustomerDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
