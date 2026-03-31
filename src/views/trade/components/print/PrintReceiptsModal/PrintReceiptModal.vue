<!--
 * @Author: bowen
 * @Date: 2023-02-07 19:47:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 14:59:55
 * @Description: 打印定金保管单
-->
<script setup lang="ts">
import DepositReturnReceiptVue from './components/DepositReturnReceipt.vue'
import DefaultTemplateVue from './components/DefaultTemplate.vue'
defineProps({
  visible: Boolean,
  type: String as PropType<
    | 'debt'
    | 'payee'
    | 'depositHolding'
    | 'costPayment'
    | 'refundForm'
    | 'depositRefund'
    | null
  >,
  id: String,
})
const emits = defineEmits(['close'])

const printReceipt = {
  id: 'printReceipt',
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="收据打印"
    width="1000px"
    align-center
    @close="emits('close')"
  >
    <!-- 定金返还单 -->
    <DepositReturnReceiptVue v-if="type === 'depositRefund'" :id="id" />
    <DefaultTemplateVue v-else :type="type" :id="id" />
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button v-print="printReceipt" type="primary">打 印</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
