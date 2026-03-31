<!--
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 18:53:38
 * @Description: 收支统计
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import AddBusinessProjectSheetsModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddBusinessProjectSheetsModal.vue'
import AddBusinessReceiptFormModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddBusinessReceiptFormModal.vue'
import AddRefundSheetModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddRefundSheetModal.vue'
import AddNewCostItemListModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddNewCostItemListModal.vue'
import AddCostPaymentOrderModalVue from '@/views/trade/secondHandHouseTrade/detail/components/IncomeAndExpenditure/components/AddCostPaymentOrderModal.vue'
import PrintBudgetSheetModalVue from '@/views/trade/components/print/PrintReceiptsModal/PrintBudgetSheetModal.vue'
import PrintReceiptModalVue from '@/views/trade/components/print/PrintReceiptsModal/PrintReceiptModal.vue'

import UploadModalVue from '@/views/trade/secondHandHouseTrade/detail/components/Deposit/components/UploadModal.vue'

import useDialog from '@/hook/useDialog'
import useMessage from '@/hook/useMessage'

import * as publicApi from '@/api/trade/secondHand/detail/incomeAndExpenditure/public'
import { PERM } from '@/directives/permission/Perm'

// 业务收款单
import BusinessReceiptSeeDetail from '@/views/finance/list/businessReceipt/components/seeDetail/SeeDetail.vue'
// 业务退款单
import RefundSeeDetail from '@/views/finance/businessReview/refund/components/checkDialog/CheckDialog.vue'
// 成本项目单
import CostItemSheetSeeDetail from '@/views/finance/businessReview/costItemSheet/components/checkDialog/CheckDialog.vue'
// 成本付款单
import CostPaymentSeeDetail from '@/views/finance/businessReview/costPayment/components/checkDialog/CheckDialog.vue'

import { useIAEStore } from '@/views/trade/secondHandHouseTrade/detail/store/useIAEStore'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const IAEStore = useIAEStore()
const infoStore = useInfoStore()
const { messageBox } = useMessage()
const { openDialog, closeDialog, dialog } = useDialog()

const AddBusinessProjectSheetsModal = reactive({
  visible: false,
  type: null,
  title: '新增业务项目单',
  data: {},
})
const AddBusinessReceiptFormModal = reactive({
  visible: false,
  title: '新增业务收款单',
  type: 'add',
  data: {},
})
const AddRefundSheetModal = reactive({
  visible: false,
  title: '新增退款单',
  type: 'add',
  data: {},
})

const AddNewCostItemListModal = reactive({
  visible: false,
  title: '新增成本项目单',
  type: 'add',
  data: {},
})

const AddCostPaymentOrderModal = reactive({
  visible: false,
  title: '新增成本付款单',
  type: 'add',
  data: {},
})

const PrintBudgetSheetModal = reactive({
  visible: false,
  title: '收据打印',
  id: '',
})

const PrintReceiptModal = reactive<{
  visible: boolean
  type:
    | 'debt'
    | 'payee'
    | 'depositHolding'
    | 'costPayment'
    | 'refundForm'
    | null
  id: string
}>({
  visible: false,
  type: null,
  id: '',
})

const uploadModal = reactive({
  visible: false,
  data: {},
})

/**
 * @description: 改变选择业务项目单
 * @param {*} id
 * @return {*}
 */
const handleChangeProjectForm = ({ id, butPcPerm }) => {
  IAEStore.businessId = id
  IAEStore.businessItemPerm = butPcPerm
  handleRefresh()
}

/**
 * @description: 撤回单据
 * @param {*} row
 * @return {*}
 */
const handleRetract = async (row) => {
  await messageBox('撤回', () => publicApi.retract(row), 'warning')
  handleRefresh()
}

/**
 * @description: 作废单据
 * @param {*} row
 * @return {*}
 */
const handleVoided = async (row) => {
  await messageBox('作废', () => publicApi.voided(row), 'warning')
  handleRefresh()
}

/**
 * @description:编辑
 * @param {*} row
 * @return {*}
 */
const handleEdit = async (row) => {
  switch (row.voucherTypeName) {
    case '业务收款单':
      AddBusinessReceiptFormModal.type = 'edit'
      AddBusinessReceiptFormModal.data = row
      AddBusinessReceiptFormModal.visible = true
      break
    case '退款单':
      AddRefundSheetModal.type = 'edit'
      AddRefundSheetModal.data = row
      AddRefundSheetModal.visible = true
      break
    case '成本项目单':
      AddNewCostItemListModal.type = 'edit'
      AddNewCostItemListModal.data = row
      AddNewCostItemListModal.visible = true
      break
    case '成本付款单':
      AddCostPaymentOrderModal.type = 'edit'
      AddCostPaymentOrderModal.data = row
      AddCostPaymentOrderModal.visible = true
      break

    default:
      break
  }
}

/**
 * @description: 刷新详情
 * @return {*}
 */
const handleRefresh = () => {
  IAEStore.getDetailList()
}

/**
 * @description: 单据类型改变
 * @param {*} id
 * @return {*}
 */
const handleChangeReceipts = () => {
  IAEStore.getReceiptsList()
}

/**
 * @description:上传材料
 * @return {*}
 */
const handleBtnUpload = async (row) => {
  uploadModal.data = row
  uploadModal.visible = true
}

const handleDetail = (row) => {
  switch (row.voucherTypeName) {
    case '业务收款单':
      openDialog('BusinessReceiptSeeDetail', row)
      break
    case '退款单':
      openDialog('RefundSeeDetail', row)
      break
    case '成本项目单':
      openDialog('CostItemSheetSeeDetail', row)
      break
    case '成本付款单':
      openDialog('CostPaymentSeeDetail', row)
      break

    default:
      break
  }
}

IAEStore.getBusinessProjectList()
</script>

<template>
  <div
    v-if="IAEStore.businessProjectList.length"
    class="jy-flex-row"
    style="padding-top: 24px"
  >
    <div class="list">
      <div class="list_header jy-align-center jy-justify-between">
        <div class="list_header_title">业务项目单</div>
        <el-button
          v-auth="[infoStore.vouchersAddBtnPerms, PERM.VOUCHER_BUSINESS_ADD]"
          color="#3370FF"
          plain
          @click="
            () => {
              AddBusinessProjectSheetsModal.visible = true
              AddBusinessProjectSheetsModal.type = 'add'
              AddBusinessProjectSheetsModal.title = '新增业务项目单'
            }
          "
          >新增</el-button
        >
      </div>
      <div
        v-for="item in IAEStore.businessProjectList"
        :key="item.id"
        class="list_item"
        :class="item.id === IAEStore.businessId ? 'list_item_active' : ''"
        @click="() => handleChangeProjectForm(item)"
      >
        {{ item.voucherCode }}
        <el-link
          v-auth="[IAEStore.businessItemPerm, PERM.edit]"
          v-if="item.id === IAEStore.businessId"
          style="margin-left: 12px"
          type="primary"
          @click="
            () => {
              AddBusinessProjectSheetsModal.visible = true
              AddBusinessProjectSheetsModal.data = item
              AddBusinessProjectSheetsModal.type = 'edit'
              AddBusinessProjectSheetsModal.title = '编辑业务项目单'
            }
          "
          >修改</el-link
        >
      </div>
    </div>
    <div class="main">
      <div class="header_bar jy-align-center jy-justify-between">
        <div class="jy-align-center">
          <div class="header_bar_title">收款/退款</div>
          <div class="header_bar_sub">
            中介类业绩：{{ IAEStore.performanceAmount.preIntermediary }}元
            金融类业绩：{{ IAEStore.performanceAmount.preFinance }}元
          </div>
        </div>
        <div class="header_bar_right">
          <el-button
            v-auth="[IAEStore.businessItemPerm, PERM.VOUCHER_COLLECTION_ADD]"
            link
            type="primary"
            @click="
              () => {
                AddBusinessReceiptFormModal.type = 'add'
                AddBusinessReceiptFormModal.visible = true
              }
            "
            >新增业务收款单</el-button
          >
          <el-button
            v-auth="[IAEStore.businessItemPerm, PERM.VOUCHER_REFUND_ADD]"
            link
            type="primary"
            @click="
              () => {
                AddRefundSheetModal.type = 'add'
                AddRefundSheetModal.visible = true
              }
            "
            >新增退款单</el-button
          >
          <el-button
            link
            type="primary"
            @click="
              () => {
                PrintBudgetSheetModal.visible = true
                PrintBudgetSheetModal.id = IAEStore.businessId
              }
            "
          >
            打印预算
          </el-button>
          <el-button
            link
            type="primary"
            @click="
              () => {
                PrintReceiptModal.visible = true
                PrintReceiptModal.type = 'debt'
                PrintReceiptModal.id = IAEStore.businessId
              }
            "
            >欠款打印</el-button
          >
        </div>
      </div>
      <el-table
        v-loading="IAEStore.staticListLoading"
        border
        :data="IAEStore.staticList"
        style="margin: 32px 0"
      >
        <el-table-column prop="projectTypeName" label="项目类型" />
        <el-table-column prop="projectDetailName" label="项目明细" />
        <el-table-column prop="receivable" label="应收金额(元)" />
        <el-table-column prop="received" label="收款金额(元)" />
        <el-table-column prop="receivedRefund" label="已收款退款(元)" />
        <el-table-column prop="noReceivedRefund" label="未收款退款(元)" />
        <el-table-column prop="arrears" label="欠款金额(元)" />
      </el-table>
      <div class="header_bar jy-align-center jy-justify-between">
        <div class="jy-align-center">
          <div class="header_bar_title">成本</div>
        </div>
        <div class="header_bar_right">
          <el-button
            v-auth="[IAEStore.businessItemPerm, PERM.VOUCHER_COST_ADD]"
            link
            type="primary"
            @click="
              () => {
                AddNewCostItemListModal.type = 'add'
                AddNewCostItemListModal.visible = true
              }
            "
            >新增成本项目单</el-button
          >
          <el-button
            v-auth="[IAEStore.businessItemPerm, PERM.VOUCHER_COST_PAY_ADD]"
            link
            type="primary"
            @click="
              () => {
                AddCostPaymentOrderModal.type = 'add'
                AddCostPaymentOrderModal.visible = true
              }
            "
            >新增成本付款单</el-button
          >
        </div>
      </div>
      <el-table
        v-loading="IAEStore.costStaticListLoading"
        border
        :data="IAEStore.costStaticList"
        style="margin: 32px 0"
      >
        <el-table-column prop="expendTypeName" label="支出类型" />
        <el-table-column prop="projectDetailName" label="支出明细" />
        <el-table-column prop="costAmount" label="成本金额(元)" />
        <el-table-column prop="paidAmount" label="已付款/扣除(元)" />
        <el-table-column prop="repayPayAmount" label="未付款(元)" />
      </el-table>
      <TitleBarVue>
        <template #title>单据交易</template>
      </TitleBarVue>
      <el-form style="margin-top: 32px">
        <el-form-item label="单据类型">
          <el-select
            v-model="IAEStore.receiptsType"
            @change="handleChangeReceipts"
          >
            <el-option value="" label="全部" />
            <el-option
              v-for="item in IAEStore.receiptsTypes"
              :key="item.code"
              :value="item.code"
              :label="item.label"
            />
          </el-select>
        </el-form-item>
      </el-form>
      <el-table
        v-loading="IAEStore.receiptsListLoading"
        :data="IAEStore.receiptsList"
      >
        <el-table-column prop="voucherCode" label="单据编号" />
        <el-table-column prop="voucherTypeName" label="类型" />
        <el-table-column prop="items" label="项目" />
        <el-table-column prop="allAmount" label="单据金额/元" />
        <el-table-column prop="makerDate" label="制单时间" />
        <el-table-column prop="voucherStatusName" label="状态">
          <template #default="{ row }">
            <div
              :style="{
                color: `var(${
                  infoStore.voucherStatusEnumColor[row.voucherStatus]
                })`,
              }"
            >
              {{ row.voucherStatusName }}
            </div>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row }">
            <div class="jy-table-operator-box">
              <!-- TODO:  跳转财务序时簿的详情 直接引用@东宇的组件 -->
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_SEE]"
                type="primary"
                @click="handleDetail(row)"
                >查看详情</el-link
              >
              <!-- TODO: 付款单和退款单有 -->
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_UPLOAD]"
                type="primary"
                @click="handleBtnUpload(row)"
                >上传证明材料</el-link
              >
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_UPDATE]"
                type="primary"
                @click="handleEdit(row)"
                >编辑</el-link
              >
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_RETRACT]"
                type="primary"
                @click="handleRetract(row)"
                >撤回</el-link
              >
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_TO_VOID]"
                type="primary"
                @click="handleVoided(row)"
                >作废</el-link
              >
              <!-- TODO:收款单有 未对接  -->
              <el-link type="primary">盖章</el-link>
              <el-link
                v-auth="[row.butPcPerm, PERM.VOUCHER_PRINT]"
                type="primary"
                @click="
                  () => {
                    PrintReceiptModal.visible = true
                    PrintReceiptModal.type = 'costPayment'
                    PrintReceiptModal.id = row.id
                  }
                "
                >打印</el-link
              >
            </div>
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
  <div v-else class="jy-flex-col jy-align-center jy-justify-center no_content">
    <div style="font-size: 38px; color: var(--el-color-info)">
      暂无业务项目单,请新增业务项目单。
    </div>
    <el-button
      v-auth="[infoStore.vouchersAddBtnPerms, PERM.VOUCHER_BUSINESS_ADD]"
      color="#3370FF"
      plain
      style="margin-top: 24px"
      @click="AddBusinessProjectSheetsModal.visible = true"
      >新增业务项目单</el-button
    >
  </div>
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
        handleRefresh()
      }
    "
  />
  <!-- 新增业务收款单 -->
  <AddBusinessReceiptFormModalVue
    :visible="AddBusinessReceiptFormModal.visible"
    :title="AddBusinessReceiptFormModal.title"
    :type="AddBusinessReceiptFormModal.type"
    :data="AddBusinessReceiptFormModal.data"
    @close="
      () => {
        AddBusinessReceiptFormModal.visible = false
      }
    "
    @refresh="
      () => {
        handleRefresh()
      }
    "
  />
  <!-- 新增退款单 -->
  <AddRefundSheetModalVue
    :visible="AddRefundSheetModal.visible"
    :title="AddRefundSheetModal.title"
    :type="AddRefundSheetModal.type"
    :data="AddRefundSheetModal.data"
    @close="
      () => {
        AddRefundSheetModal.visible = false
      }
    "
    @refresh="
      () => {
        handleRefresh()
      }
    "
  />
  <!-- 新增成本项目单 -->
  <AddNewCostItemListModalVue
    :visible="AddNewCostItemListModal.visible"
    :title="AddNewCostItemListModal.title"
    :type="AddNewCostItemListModal.type"
    :data="AddNewCostItemListModal.data"
    @close="
      () => {
        AddNewCostItemListModal.visible = false
      }
    "
    @refresh="
      () => {
        handleRefresh()
      }
    "
  />
  <!-- 新增成本付款单 -->
  <AddCostPaymentOrderModalVue
    :visible="AddCostPaymentOrderModal.visible"
    :title="AddCostPaymentOrderModal.title"
    :type="AddCostPaymentOrderModal.type"
    :data="AddCostPaymentOrderModal.data"
    @close="
      () => {
        AddCostPaymentOrderModal.visible = false
      }
    "
    @refresh="
      () => {
        handleRefresh()
      }
    "
  />
  <PrintBudgetSheetModalVue
    :visible="PrintBudgetSheetModal.visible"
    :title="PrintBudgetSheetModal.title"
    :id="PrintBudgetSheetModal.id"
    @close="PrintBudgetSheetModal.visible = false"
  />
  <PrintReceiptModalVue
    :visible="PrintReceiptModal.visible"
    template="default"
    :type="PrintReceiptModal.type"
    :id="PrintReceiptModal.id"
    @close="PrintReceiptModal.visible = false"
  />

  <UploadModalVue
    :visible="uploadModal.visible"
    :data="uploadModal.data"
    @close="
      () => {
        uploadModal.visible = false
      }
    "
    @refresh="handleRefresh"
  />
  <BusinessReceiptSeeDetail
    v-if="dialog['BusinessReceiptSeeDetail']"
    :row="dialog.row"
    @close="closeDialog('BusinessReceiptSeeDetail')"
  />
  <RefundSeeDetail
    type="see"
    v-if="dialog['RefundSeeDetail']"
    :row="dialog.row"
    @close="closeDialog('RefundSeeDetail')"
  />
  <CostItemSheetSeeDetail
    type="see"
    v-if="dialog['CostItemSheetSeeDetail']"
    :row="dialog.row"
    @close="closeDialog('CostItemSheetSeeDetail')"
  />
  <CostPaymentSeeDetail
    type="see"
    v-if="dialog['CostPaymentSeeDetail']"
    :row="dialog.row"
    @close="closeDialog('CostPaymentSeeDetail')"
  />
</template>

<style lang="scss" scoped>
.list {
  width: 247px;
  height: 100%;
  border-right: 1px solid #dbdee9;
  &_header {
    height: 58px;
    padding-right: 16px;
    &_title {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
      margin-left: 32px;
    }
  }
  &_item {
    display: flex;
    align-items: center;
    // justify-content: center;
    padding-left: 32px;
    width: 228px;
    height: 42px;
    cursor: pointer;
    &_active {
      background: #ebeef2;
      color: var(--jy-color-blue);
    }
  }
}
.main {
  width: 100%;
  margin-left: 18px;
}

.no_content {
  width: 100%;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
}

.header_bar {
  // width: 100%;
  height: 58px;
  // margin-top: 22px;
  background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
  &_title {
    font-size: 16px;
    font-weight: 600;
    margin-left: 16px;
    color: #1f2329;
  }
  &_sub {
    margin-left: 12px;
  }
  &_right {
    margin-right: 22px;
  }
}
</style>
