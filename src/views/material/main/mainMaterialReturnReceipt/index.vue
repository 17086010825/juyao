<!--
 * @Description: $主材退料收款单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:56:09
-->
<template>
  <div class="main-material-payment">
    <header class="header">
      <TitleBar>
        <template #title>主材退料收款单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="addFlag" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <div
      v-for="(item, index) in list.length ? list : [{}]"
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
          <DotStatus :has-dot="false" :status="item.status" :options="options">
            {{ item.statusName }}
          </DotStatus>
        </div>
        <div class="btn-box hz-pr20">
          <el-button v-if="getHexAuth(item.buttonCode, 2)" type="primary" @click="onCheckClick(item, 1)"
            >提 交</el-button
          >
          <!--行政经理审核-->
          <el-button v-if="getHexAuth(item.buttonCode, 16)" type="primary" @click="onCheck(item, 2)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 32)" type="warning" @click="onCheck(item, 4)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 64)" type="warning" @click="onCheck(item, 5)">反审核</el-button>

          <el-button v-if="getHexAuth(item.buttonCode, 4)" type="danger" plain @click="onCheck(item, 9)"
            >作 废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 16384)" type="success" @click="onCheckClick(item, 3)"
            >收款</el-button
          >
        </div>
      </header>
      <div class="bill">
        <div class="flex hz-mt20">
          <div>单据日期: {{ item.submitTime || '-' }}</div>
          <div>单据编号: {{ item.code || '-' }}</div>
          <div>合同编号: {{ item.dealCode || '-' }}</div>
          <div>工程地址: {{ item.address || '-' }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10">
          <el-table :data="item.detailVOList" class="hz-house-table" border>
            <el-table-column type="index" width="70px" label="序号" />
            <el-table-column prop="returnCode" min-width="150px" label="退料单据编号" />
            <el-table-column prop="materialsCode" min-width="130px" label="编码" />
            <el-table-column prop="materialsName" min-width="110px" label="名称" />
            <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column prop="returnNum" align="right" min-width="90px" label="退料量">
              <template #default="{ row }">
                {{ toFixedTwo(row.returnNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="recNum" align="right" min-width="130px" label="供应商结算量">
              <template #default="{ row }">
                {{ toFixedTwo(row.recNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="recPrice" align="right" min-width="90px" label="单价">
              <template #default="{ row }">
                {{ toFixedTwo(row.recPrice) }}
              </template>
            </el-table-column>
            <el-table-column prop="AccPrice" min-width="90px" align="right" label="金额">
              <template #default="{ row }">
                {{ toFixedTwo(row.AccPrice) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="90px" label="备注" />
          </el-table>
        </div>
        <div class="material-total">
          <div>合计: {{ toFixedTwo(Number(item.returnMoney)) }}</div>
        </div>
        <div class="line hz-mt10" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.submitName || '-' }}</div>
          <div>行政经理审核: {{ item.managerName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>供应商编码：{{ item.supplierCode || '-' }}</div>
          <div>供应商名称：{{ item.supplierName || '-' }}</div>
          <div>收款银行：{{ item.bankName || '-' }}</div>
          <div>银行账号：{{ item.bankCard || '-' }}</div>
        </div>
      </div>
    </div>
    <!--   新增弹窗  -->
    <MainMaterialReturnReceiptAddDialog
      v-if="dialog.visible && dialog.type === 0"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--   提交 -->
    <MainMaterialReturnReceiptChooseManagerDialog
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import MainMaterialReturnReceiptAddDialog from '@/views/material/components/dialog/MainMaterialReturnReceiptAddDialog.vue'
import MainMaterialReturnReceiptChooseManagerDialog from '@/views/material/components/dialog/MainMaterialReturnReceiptChooseManager.vue'
import { returnPaymentChangeStatus, returnPaymentList } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { getHexAuth } from '@/utils/material/utils'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const data = reactive({
  list: [],
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  addFlag: false,
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'complete',
    4: 'complete',
    9: 'fail',
  },
})

const { list, addFlag, options, dialog } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await returnPaymentList({
    dealType: type,
    dealId,
    dealCode,
  })
  if (res.code === 200) {
    data.list = (res.data.returnPaymentVOList || []).reverse()
    data.addFlag = res.data.addFlag
  }
}

function openAddDialog() {
  dialogChange({ visible: true, type: 0 })
}

function complete() {
  onClose()
  getList()
}
function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
}
function onCheck(item, type) {
  ElMessageBox.confirm('是否继续操作!', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      returnPaymentChangeStatus({ status: type, paymentId: item.id }).then((res) => {
        if (res.code === 200) {
          successMessage('操作成功')
          complete()
        }
      })
    })
    .catch(() => ({}))
}

function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}

function onCheckClick(item, type) {
  dialogChange({ visible: true, type: 1, details: { ...item, type } })
}
</script>
