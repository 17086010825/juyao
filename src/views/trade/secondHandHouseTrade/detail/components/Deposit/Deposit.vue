<!--
 * @Author: bowen
 * @Date: 2023-02-02 11:15:55
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 19:33:27
 * @Description: 定金保管
-->
<script setup lang="ts">
import CardVue from './components/Card.vue'
import DepositHoldingReceiptModalVue from '@/views/trade/secondHandHouseTrade/detail/modalComponents/ReceiptsModal/DepositHoldingReceiptModal.vue'
import DepositReturnReceiptModalVue from '@/views/trade/secondHandHouseTrade/detail/modalComponents/ReceiptsModal/DepositReturnReceiptModal.vue'

import { PERM } from '@/directives/permission/Perm'

import { useDepositStore } from '@/views/trade/secondHandHouseTrade/detail/store/useDepositStore'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const depositStore = useDepositStore()
const infoStore = useInfoStore()

// 定金保管单
const DepositHoldingReceiptModal = reactive({
  visible: false,
  type: 'add',
})
// 定金返还单
const DepositReturnReceiptModal = reactive({
  visible: false,
  type: 'add',
})

const handleRefresh = () => {
  depositStore.getStaticList()
  depositStore.getList()
}
handleRefresh()
</script>

<template>
  <div style="padding: 32px 38px">
    <div class="header jy-align-center jy-justify-between">
      <div class="title">定金</div>
      <div>
        <el-button
          v-auth="[infoStore.vouchersAddBtnPerms, PERM.VOUCHER_DEPOSIT_ADD]"
          link
          type="primary"
          @click="DepositHoldingReceiptModal.visible = true"
          >新增定金保管单</el-button
        >
        <el-button
          v-auth="[
            infoStore.vouchersAddBtnPerms,
            PERM.VOUCHER_DEPOSIT_RETURN_ADD,
          ]"
          link
          type="primary"
          @click="DepositReturnReceiptModal.visible = true"
          >新增定金返还</el-button
        >
      </div>
    </div>
    <el-table :data="depositStore.staticList">
      <el-table-column prop="voucherCode" label="单据编号" />
      <el-table-column prop="depositAmount" label="定金金额(元)" />
      <el-table-column prop="returnedAmount" label="已返金额(元)" />
      <el-table-column prop="tobeReturnedAmount" label="待返金额(元)" />
    </el-table>

    <el-form style="margin-top: 32px">
      <el-form-item prop="" label="单据类型">
        <el-select
          v-model="depositStore.voucherDepositType"
          @change="() => depositStore.getList()"
        >
          <el-option
            v-for="item in depositStore.receiptsTypes"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <div>
      <el-row :gutter="24">
        <el-col
          v-for="item in depositStore.list"
          :key="item.id"
          :xs="24"
          :sm="24"
          :md="24"
          :lg="12"
          :xl="8"
        >
          <CardVue :data="item" @refresh="handleRefresh" />
        </el-col>
      </el-row>
    </div>
  </div>
  <DepositHoldingReceiptModalVue
    :visible="DepositHoldingReceiptModal.visible"
    :type="DepositHoldingReceiptModal.type"
    @close="
      () => {
        DepositHoldingReceiptModal.visible = false
        handleRefresh()
      }
    "
  />
  <DepositReturnReceiptModalVue
    :visible="DepositReturnReceiptModal.visible"
    :type="DepositReturnReceiptModal.type"
    @close="
      () => {
        DepositReturnReceiptModal.visible = false
        handleRefresh()
      }
    "
  />
</template>

<style lang="scss" scoped>
.header {
  height: 58px;
  background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
  margin-bottom: 19px;
  .title {
    font-size: 16px;
    font-weight: 600;
    color: #1f2329;
    margin-left: 17px;
  }
}
</style>
