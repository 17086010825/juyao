<template>
  <div>
    <TitleBar>
      <template #title>人工费付款单</template>
      <template #subtitle>({{ dealCode }})</template>
    </TitleBar>
    <el-button v-if="addFlag" class="hz-ml20 hz-mb20" type="success" @click="openAddBefore">新 增</el-button>
    <!--   缺省 -->
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期: {{ '-' }}</div>
        <div>单据编号: {{ '-' }}</div>
        <div>合同编号: {{ '-' }}</div>
        <div>工程地址: {{ '-' }}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="hz-m-col10">
        <el-table :data="[]" class="hz-house-table" :height="400" border>
          <el-table-column type="index" width="90px" label="序号" />
          <el-table-column prop="AAAA" min-width="90px" label="工种" />
          <el-table-column prop="AAAA" min-width="120px" label="性质" />
          <el-table-column prop="AAAA" min-width="120px" label="名称" />
          <el-table-column prop="AAAA" min-width="120px" label="单位" />
          <el-table-column prop="AAAA" min-width="90px" label="用工数量" />
          <el-table-column prop="AAAA" min-width="90px" label="确认用工数量" />
          <el-table-column prop="AAAA" min-width="90px" label="备注" />
        </el-table>
      </div>
      <div class="line" />
      <div class="flex">
        <div>制单人: {{ '-' }}</div>
        <div>行政经理审核: {{ '-' }}</div>
        <div>财务部审核: {{ '-' }}</div>
      </div>
    </div>
    <!--   单据 -->
    <div v-else>
      <div
        v-for="(item, index) in list"
        :key="item.id"
        class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
      >
        <header class="material-bill-header">
          <div class="header-title">
            <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
            <DotStatus :has-dot="false" :status="item.checkStatus" :options="options">
              {{ item.checkStatusName }}
            </DotStatus>
          </div>
          <div class="btn-box hz-pr20">
            <!--          [1, 2, 4, 8, 16, 32, 64, 128]//1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核;128新增;修改256；撤销修改：512 出纳付款1024 期初2048 缴纳4096 支出8192-->
            <el-button v-if="getHexAuth(item.buttonType, 2)" type="primary" @click="onCheck(item, 0)">提 交</el-button>
            <el-button v-if="getHexAuth(item.buttonType, 256)" type="" plain @click="openUpdate(item)">修 改</el-button>
            <el-button v-if="getHexAuth(item.buttonType, 16)" type="primary" @click="onCheck(item, 1)">审 核</el-button>
            <el-button v-if="getHexAuth(item.buttonType, 32)" type="warning" @click="onCheck(item, 2)">驳 回</el-button>
            <el-button v-if="getHexAuth(item.buttonType, 64)" type="warning" @click="onCheck(item, 3)"
              >反审核</el-button
            >

            <el-button v-if="getHexAuth(item.buttonType, 4)" type="danger" plain @click="onCheck(item, 4)"
              >作 废</el-button
            >
            <el-button v-if="getHexAuth(item.buttonType, 1024)" type="success" @click="onPay(item)">付款</el-button>
          </div>
        </header>
        <div class="bill">
          <div class="flex hz-mt20">
            <div>单据日期: {{ item.createTime || '-' }}</div>
            <div>单据编号: {{ item.code || '-' }}</div>
            <div>合同编号: {{ item.dealCode || '-' }}</div>
          </div>
          <div class="weight-line" />
          <div class="line" />
          <div ref="tableRef" class="hz-p-col10">
            <el-table :data="item.details" class="hz-house-table" border :span-method="summaryMethod">
              <el-table-column prop="workName" min-width="90px" label="工种">
                <template>
                  {{ item.workName || '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="natureName" min-width="120px" label="性质">
                <template>
                  {{ item.natureName || '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="name" min-width="120px" label="名称" />
              <el-table-column prop="unit" min-width="120px" label="单位" />
              <el-table-column prop="useNumber" align="right" min-width="90px" label="用工数量">
                <template #default="{ row }">
                  {{ toFixedTwo(row.useNumber) }}
                </template>
              </el-table-column>
              <el-table-column prop="useNumber" align="right" min-width="90px" label="确认用工数量">
                <template #default="{ row }">
                  {{ toFixedTwo(row.useNumber) }}
                </template>
              </el-table-column>
              <el-table-column prop="remark" min-width="200px" show-overflow-tooltip label="备注" />
            </el-table>
          </div>
          <div class="material-total">
            <div>合计金额: {{ toFixedTwo(Number(item.totalAmount)) }}</div>
            <div>抹零金额: {{ toFixedTwo(Number(item.changeAmount)) }}</div>
            <div>抹零后金额: {{ toFixedTwo(Number(item.finalAmount)) }}</div>
          </div>
          <div class="line hz-mt10" />
          <div class="flex hz-h50">
            <div>制单人: {{ item.createName || '-' }}</div>
            <div>行政经理审核: {{ item.managerCheckName || '-' }}</div>
            <div>财务部审核: {{ item.financeName || '-' }}</div>
          </div>
          <div class="flex material-bill-bottom hz-h65">
            <div>工人姓名：{{ item.manpowerName || '-' }}</div>
            <div>联系电话：{{ item.manpowerPhone || '-' }}</div>
            <div>收款账号：{{ item.manpowerCard || '-' }}</div>
            <div>收款银行：{{ item.manpowerBankName || '-' }}</div>
          </div>
        </div>
      </div>
    </div>
    <!-- 选择用工单编号 -->
    <WorkerPaymentChooseCode
      v-if="dialog.visible && dialog.type === 0"
      :data="dialog"
      @close="onClose"
      @complete="openAdd"
    />
    <!--  新增/修改  -->
    <WorkerPaymentAdd
      v-if="dialog.visible && dialog.type === 1"
      :id="id"
      :dialog-type="dialogType"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--  付款  -->
    <WorkerPaymentPay
      v-if="dialog.visible && dialog.type === 2"
      :id="id"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script lang="ts" setup>
import WorkerPaymentAdd from '@/views/material/components/dialog/WorkerPaymentAdd.vue'
import WorkerPaymentChooseCode from '@/views/material/components/dialog/WorkerPaymentChooseCode.vue'
import WorkerPaymentPay from '@/views/material/components/dialog/WorkerPaymentPay.vue'
import '@/views/material/styles/billCard.scss'

import {
  decorationOtherManpowerPaymentClerkPending,
  decorationOtherManpowerPaymentFinanceApproved,
  decorationOtherManpowerPaymentFinanceReject,
  decorationOtherManpowerPaymentFinanceUnAudit,
  decorationOtherManpowerPaymentInvalid,
  decorationOtherManpowerPaymentList,
  decorationOtherManpowerPaymentManagerApproved,
  decorationOtherManpowerPaymentManagerReject,
  decorationOtherManpowerPaymentManagerUnAudit,
} from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const data = reactive<any>({
  addFlag: false,
  list: [],
  id: '',
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  dialogType: '', // 0新增1修改
  // cellStyle: (row, column, rowIndex) => {
  //   return {}
  // },
  // 0已保存 1-文员提交待行政经理审核 2-行政经理审核通过 3-行政经理反审核 4.财务审核通过 5财务反审核 6已付款 7整张作废
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'fail',
    4: 'complete',
    5: 'fail',
    6: 'complete',
    7: 'fail',
  },
})
const { addFlag, list, id, dialogType, options, dialog } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

function getList() {
  decorationOtherManpowerPaymentList({
    dealCode,
    dealId,
    type,
  }).then((res) => {
    if (res.code === 200) {
      data.list = (res.data.payments || []).reverse()
      data.addFlag = res.data.buttonType
    }
  })
}
function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
}
// 完成
function complete() {
  onClose()
}
function openAddBefore() {
  data.dialogChange({ visible: true, type: 0 })
}

function openAdd(id) {
  data.id = id
  data.dialogType = 0
  data.dialogChange({ visible: true, type: 1 })
}

function openUpdate(item) {
  data.id = item.id
  data.dialogType = 1
  data.dialogChange({ visible: true, type: 1 })
}

function summaryMethod({ column, rowIndex }) {
  if (['natureName', 'workName'].includes(column.property)) {
    if (rowIndex === 0) {
      return [Number.MAX_SAFE_INTEGER, 1]
    } else {
      return [0, 1]
    }
  }
}
function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}
function onPay(item) {
  data.dialogChange({ visible: true, type: 2, details: item })
}

function onCheck(item, type) {
  // 0已保存 1-文员提交待行政经理审核 2-行政经理审核通过 3-行政经理反审核 4.财务审核通过 5财务反审核 6已付款 7整张作废
  let request = null
  let tip = '操作'
  // 提交
  if (type === 0) {
    request = decorationOtherManpowerPaymentClerkPending
    tip = '提交'
  }
  // 审核
  if (type === 1) {
    tip = '审核'
    // 行政经理审核
    if ([1, 5].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentManagerApproved
    }
    // 财务审核
    if ([2].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentFinanceApproved
    }
  }
  // 驳回
  if (type === 2) {
    tip = '驳回'
    // 行政经理驳回
    if ([1, 5].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentManagerReject
    }
    // 财务驳回
    if ([2].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentFinanceReject
    }
  }
  // 反审核
  if (type === 3) {
    tip = '反审核'
    // 行政经理反审核
    if ([2].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentManagerUnAudit
    }
    // 财务反审核
    if ([4].includes(item.checkStatus)) {
      request = decorationOtherManpowerPaymentFinanceUnAudit
    }
  }
  // 作废
  if (type === 4) {
    tip = '作废'
    request = decorationOtherManpowerPaymentInvalid
  }
  if (!request) {
    return
  }
  ElMessageBox.confirm(`继续${tip}?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      request(item.id).then((res) => {
        if (res.code === 200) {
          successMessage(`${tip}成功`)
          getList()
        }
      })
    })
    .catch(() => ({}))
}
</script>

<style scoped lang="scss">
:deep() {
  .hz-house-table td:first-child .cell {
    padding-left: 12px;
    padding-right: 0;
  }
}
</style>
