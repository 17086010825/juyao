<!--
 * @Author: bowen
 * @Date: 2023-02-03 14:40:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 18:59:56
 * @Description: 交易概览
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import TradeCardVue from '@/views/trade/components/TradeCard.vue'

import HandlingStatusVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/HandlingStatus/HandlingStatus.vue'
import SparePartsListVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/SparePartsList/SparePartsList.vue'

import ProgressVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/Progress.vue'
import HandoverSheetsVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/OverviewOfTransactions/components/HandoverSheets.vue'

import DepositHoldingReceiptModalVue from '@/views/trade/secondHandHouseTrade/detail/modalComponents/ReceiptsModal/DepositHoldingReceiptModal.vue'
import AddContractModalVue from '@/views/trade/components/ContractInfoModal.vue'
import AddBusinessProjectSheetsModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddBusinessProjectSheetsModal.vue'

import { PERM } from '@/directives/permission/Perm'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

// 定金保管单
const DepositHoldingReceiptModal = reactive({
  visible: false,
  type: 'add',
})

const AddContractModal = reactive<{
  visible: boolean
  title: string
  type: 'add' | 'edit' | 'discharge'
  id: string
}>({
  visible: false,
  title: '新增合同',
  type: 'add',
  id: '',
})

const AddBusinessProjectSheetsModal = reactive({
  visible: false,
  type: null,
  title: '新增业务项目单',
  data: {},
})
</script>

<template>
  <TitleBarVue :margin-bottom="0">
    <template #title>交易情况概览</template>
  </TitleBarVue>
  <el-row :gutter="24" class="area_content">
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <TradeCardVue
        title="定金保管单"
        has-right
        type="add"
        default-btn-text="新增"
        :color-type="
          infoStore.tradeInfoOverView.depositListVOList ? 'success' : 'warning'
        "
        :perm="[infoStore.vouchersAddBtnPerms, PERM.VOUCHER_DEPOSIT_ADD]"
        @icon-click="DepositHoldingReceiptModal.visible = true"
        @right-click="infoStore.activeTab = 'deposit'"
        @btn-click="DepositHoldingReceiptModal.visible = true"
      >
        <template #right>
          共{{ infoStore.tradeInfoOverView.depositListVOList?.length }}条记录
        </template>
        <el-table
          v-if="infoStore.tradeInfoOverView.depositListVOList?.length"
          :data="infoStore.tradeInfoOverView.depositListVOList?.slice(0, 2)"
        >
          <el-table-column prop="voucherCode" label="编号" />
          <el-table-column prop="allAmount" label="单据金额" />
          <el-table-column prop="makerDate" label="创建时间" />
          <el-table-column prop="voucherStatusName" label="状态">
            <template #default="{ row }">
              <div
                :style="
                  row.voucherStatus === 2
                    ? { color: 'var(--jy-color-green)' }
                    : {}
                "
              >
                {{ row.voucherStatusName }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </TradeCardVue>
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <TradeCardVue
        title="合同信息"
        has-right
        type="add"
        default-btn-text="新增"
        :color-type="
          infoStore.tradeInfoOverView.dealContractVoList ? 'success' : 'warning'
        "
        :perm="[infoStore.vouchersAddBtnPerms, PERM.add_contract]"
        @icon-click="
          () => {
            AddContractModal.id = infoStore.primaryId
            AddContractModal.type = 'add'
            AddContractModal.visible = true
          }
        "
        @right-click="infoStore.activeTab = 'contract'"
        @btn-click="
          () => {
            AddContractModal.id = infoStore.primaryId
            AddContractModal.type = 'add'
            AddContractModal.visible = true
          }
        "
      >
        <template #right>
          共{{ infoStore.tradeInfoOverView.dealContractVoList?.length }}条记录
        </template>
        <el-table
          v-if="infoStore.tradeInfoOverView.dealContractVoList?.length"
          :data="infoStore.tradeInfoOverView.dealContractVoList?.slice(0, 2)"
        >
          <el-table-column prop="contractCode" label="编号" />
          <el-table-column prop="contractTypeName" label="类型" />
          <el-table-column prop="contractPropertyName" label="性质" />
          <el-table-column prop="makerDate" label="创建时间" />
          <el-table-column prop="contractStatusName" label="状态">
            <template #default="{ row }">
              <div
                :style="
                  row.contractStatus === 10
                    ? { color: 'var(--jy-color-green)' }
                    : {}
                "
              >
                {{ row.contractStatusName }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </TradeCardVue>
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <TradeCardVue
        title="业务项目单"
        has-right
        type="add"
        default-btn-text="新增"
        :color-type="
          infoStore.tradeInfoOverView.dealBusinessVO?.details
            ? 'success'
            : 'warning'
        "
        :perm="[infoStore.vouchersAddBtnPerms, PERM.VOUCHER_BUSINESS_ADD]"
        @icon-click="
          () => {
            AddBusinessProjectSheetsModal.visible = true
            AddBusinessProjectSheetsModal.type = 'add'
            AddBusinessProjectSheetsModal.title = '新增业务项目单'
          }
        "
        @right-click="infoStore.activeTab = 'incomeAndExpenditure'"
        @btn-click="
          () => {
            AddBusinessProjectSheetsModal.visible = true
            AddBusinessProjectSheetsModal.type = 'add'
            AddBusinessProjectSheetsModal.title = '新增业务项目单'
          }
        "
      >
        <template #right>
          共{{
            infoStore.tradeInfoOverView.dealBusinessVO?.details?.length || 0
          }}条记录
        </template>
        <el-table
          v-if="infoStore.tradeInfoOverView.dealBusinessVO?.details?.length"
          :data="
            infoStore.tradeInfoOverView.dealBusinessVO?.details?.slice(0, 2)
          "
        >
          <el-table-column prop="voucherCode" label="编号" />
          <el-table-column prop="flagCost" label="成本单据">
            <template #default="{ row }">
              {{ row.flagCost === 1 ? '已录入' : '未录入' }}
            </template>
          </el-table-column>
          <el-table-column prop="flagIntermediaryShare" label="中介分成">
            <template #default="{ row }">
              {{ row.flagIntermediaryShare === 1 ? '已设置' : '未设置' }}
            </template>
          </el-table-column>
          <el-table-column prop="flagFinanceShare" label="金融分成">
            <template #default="{ row }">
              <div
                :style="
                  row.flagFinanceShare === 1
                    ? { color: 'var(--jy-color-green)' }
                    : { color: 'var(--jy-color-red)' }
                "
              >
                {{ row.flagFinanceShare === 1 ? '已设置' : '未设置' }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </TradeCardVue>
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <HandlingStatusVue />
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <SparePartsListVue />
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <ProgressVue />
    </el-col>
    <el-col :xs="24" :sm="12" :md="12" :lg="12" :xl="8">
      <HandoverSheetsVue />
    </el-col>
  </el-row>
  <DepositHoldingReceiptModalVue
    :visible="DepositHoldingReceiptModal.visible"
    :type="DepositHoldingReceiptModal.type"
    @close="
      () => {
        DepositHoldingReceiptModal.visible = false
        infoStore.getInfo()
      }
    "
  />
  <AddContractModalVue
    :model-value="AddContractModal.visible"
    :title="AddContractModal.title"
    :type="AddContractModal.type"
    :id="AddContractModal.id"
    @close="
      () => {
        AddContractModal.visible = false

        infoStore.getInfo()
      }
    "
  />
  <!-- 新增业务项目单 -->
  <AddBusinessProjectSheetsModalVue
    :visible="AddBusinessProjectSheetsModal.visible"
    :title="AddBusinessProjectSheetsModal.title"
    :type="AddBusinessProjectSheetsModal.type"
    :data="AddBusinessProjectSheetsModal.data"
    @close="
      () => {
        AddBusinessProjectSheetsModal.visible = false
      }
    "
    @refresh="
      () => {
        infoStore.getInfo()
      }
    "
  />
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;
}
</style>
