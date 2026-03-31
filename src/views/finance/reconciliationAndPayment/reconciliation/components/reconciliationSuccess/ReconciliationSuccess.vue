<!--
 * @Description:对账成功
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { vouchersAccountsAcccountSuccess, vouchersAccountsByIdAccount } from '@/api/finance/reconciliationAndPayment'
import useBank from '@/hook/useBank'
import useEnum from '@/hook/useEnum'
import { errorMessage, successMessage } from '@/utils/message'

const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'complete'])

const { bankCardInfo, getBankCardInfo } = useBank()
const { enumMap, initEnum } = useEnum()
const formRef = ref()
const formData = reactive({
  voucherWater: '',
  amount: '',
  voucherType: '',
  version: '',
  dealId: '',
  id: '',
  bankId: '',
})
const rules = {
  bankId: [{ required: true, message: '请选择银行', trigger: ['change', 'blur'] }, {}],
}

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
    onSave()
  })
}

async function onSave() {
  await vouchersAccountsAcccountSuccess({
    dealId: props.row.dealId,
    id: props.row.id,
    version: props.row.version,
    bankId: formData.bankId,
  })
  successMessage('操作成功')
  emits('complete')
  emits('close')
}
~(async () => {
  getBankCardInfo()
  const res: any = await vouchersAccountsByIdAccount(props.row)
  Object.assign(formData, res.data)
  initEnum()
})()
</script>
<template>
  <div>
    <el-dialog width="400" center title="提示" :model-value="true" :before-close="onClose">
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <div class="ml-46px mb-20px" style="color: #000">{{ enumMap['VoucherStatusEnum']?.voucherType?.label }}</div>
        <el-form-item label="流水号:" prop="processName">
          <div>
            {{ formData.voucherWater }}
          </div>
        </el-form-item>
        <el-form-item label="金额:" prop="processName">
          <div>{{ formData.amount }}元</div>
        </el-form-item>
        <el-form-item label="银行信息:" prop="bankId">
          <el-select v-model="formData.bankId" class="w-100" placeholder="请选择">
            <el-option v-for="item in bankCardInfo" :key="item.id" :label="item.bankMsg" :value="item.id.toString()" />
          </el-select>
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
