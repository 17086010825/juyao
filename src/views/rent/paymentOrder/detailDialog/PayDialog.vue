<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 11:30:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 21:11:40
 * @FilePath: \juyao-platform\src\views\rent\PaymentOrder\detailDialog\PayDialog.vue
 * @Description: 付款单详情-付款
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { paymentUpdatePayment } from '@/api/shopRent'
import useEnum from '@/hook/useEnum'

const { initBankEnum, enumMap } = useEnum()

const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const state = reactive({
  showPaymentDialog: true,
  bank: '',
  bankEnum: [],
})
const emit = defineEmits(['cancel', 'getDetail'])

watchEffect(() => {
  console.log('data', props.data)
})

const closeDialog = () => {
  emit('cancel')
}
// 付款
const paymentClick = () => {
  const bankList = enumMap.value['BankEnum'] || []
  const query = {
    accountBNumber: state.bank,
    bank: bankList.find((ele) => ele.cardNum === state.bank).bankMsg,
  }
  paymentUpdatePayment(props.data.id, query).then((res) => {
    if (res.code === 200) {
      closeDialog()
      emit('getDetail')
      ElMessage.success('付款成功')
    }
  })
}

onMounted(() => {
  initBankEnum()
})
</script>
<template>
  <el-dialog
    v-model="state.showPaymentDialog"
    title="付款"
    width="500px"
    :before-close="closeDialog"
  >
    <div class="payment-dialog-item">
      <div>银行选择:</div>
      <el-select v-model="state.bank" filterable>
        <el-option
          v-for="item in enumMap['BankEnum']"
          :key="item.cardNum"
          :value="item.cardNum"
          :label="item.bankMsg"
        />
      </el-select>
    </div>
    <template #footer>
      <el-button @click="closeDialog">取消</el-button>
      <el-button type="primary" @click="paymentClick">确定</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" setup>
.payment-dialog-item {
  display: grid;
  grid-gap: 20px;
  grid-template-columns: auto 1fr;
  align-items: center;
}
</style>
