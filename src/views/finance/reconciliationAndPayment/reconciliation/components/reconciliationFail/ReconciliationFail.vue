<!--
 * @Description: 对账失败
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { vouchersAccountsAccountFail, vouchersAccountsByIdAccount } from '@/api/finance/reconciliationAndPayment'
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
const { initEnum } = useEnum()
const formRef = ref()
const formData = reactive({
  reason: '',
  voucherWater: '',
  amount: '',
  voucherType: '',
  version: '',
  dealId: '',
  id: '',
  failReason: '',
})
const rules = {
  failReason: [{ required: true, message: '请输入失败原因', trigger: ['change', 'blur'] }, {}],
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
  await vouchersAccountsAccountFail({
    id: props.row.id,
    version: props.row.version,
    failReason: formData.failReason,
    dealId: props.row.dealId,
  })
  successMessage('操作成功')
  emits('complete')
  emits('close')
}
~(async () => {
  const res: any = await vouchersAccountsByIdAccount(props.row)
  Object.assign(formData, res.data)
  initEnum()
})()
</script>
<template>
  <div>
    <el-dialog width="500" title="对账失败" :model-value="true" :before-close="onClose">
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <div class="ml-46px mb-20px" style="color: #000">定金保管单</div>
        <el-form-item label="流水号:" prop="processName">
          <div>
            {{ formData.voucherWater }}
          </div>
        </el-form-item>
        <el-form-item label="金额:" prop="processName">
          <div>
            {{ formData.amount + '元' }}
          </div>
        </el-form-item>
        <el-form-item label="失败原因:" prop="failReason">
          <el-input v-model="formData.failReason" type="textarea" placeholder="请输入失败原因" />
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-center">
        <el-button type="primary" @click="onComplete">提 交</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
