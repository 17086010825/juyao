<!--
 * @Description: #轻辅退料收款单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <div class="main-material-payment">
    <header class="header">
      <TitleBar>
        <template #title>轻辅退料收款单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="xzButton" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <div
      v-for="(item, index) in list.length ? list : [{}]"
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
          <DotStatus :has-dot="false" :status="item.state" :options="options">
            {{ item.stateName }}
          </DotStatus>
        </div>
        <div class="btn-box hz-pr20">
          <!--          [1, 2, 4, 8, 16, 32, 64, 128]//1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核;128新增;修改256；撤销修改：512 出纳付款1024 期初2048 缴纳4096 支出8192-->
          <el-button v-if="getHexAuth(item.buttonType, 2)" type="primary" @click="onCheckClick(item, 0)"
            >提 交</el-button
          >
          <!--行政经理审核-->
          <el-button v-if="getHexAuth(item.buttonType, 16)" type="primary" @click="onCheck(item, 2)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 32)" type="warning" @click="onCheck(item, 1)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 64)" type="warning" @click="onCheck(item, 4)">反审核</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 4)" type="danger" plain @click="onCheck(item, 3)"
            >作 废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 16384)" type="success" @click="onCheckClick(item, 7)"
            >收款</el-button
          >
        </div>
      </header>
      <div class="bill">
        <div class="flex hz-mt20">
          <div>单据日期: {{ item.documentTime || '-' }}</div>
          <div>单据编号: {{ item.otherCode || '-' }}</div>
          <div>合同编号: {{ item.dealCode || '-' }}</div>
          <div>工程地址: {{ item.site || '-' }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="py-10px">
          <el-table :data="item.retPaymentDetailVos" class="hz-house-table" border>
            <el-table-column type="index" width="90px" label="序号" />
            <el-table-column prop="retreatCode" min-width="150px" label="退料单据编号" />
            <el-table-column prop="descriptionCode" min-width="130px" label="编码" />
            <el-table-column prop="descriptionName" min-width="90px" label="名称" />
            <el-table-column prop="specification" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.specification || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="returnNum" align="right" min-width="90px" label="退料量">
              <template #default="{ row }">
                {{ toFixedTwo(row.returnNum) }}
              </template>
            </el-table-column>

            <el-table-column prop="price" align="right" min-width="90px" label="单价">
              <template #default="{ row }">
                {{ toFixedTwo(row.price) }}
              </template>
            </el-table-column>
            <el-table-column prop="amout" min-width="90px" align="right" label="金额">
              <template #default="{ row }">
                {{ toFixedTwo(row.amout) }}
              </template>
            </el-table-column>
            <el-table-column prop="remarks" min-width="90px" label="备注">
              <template #default="{ row }">
                {{ row.remarks || '-' }}
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="material-total">
          <div>合计: {{ toFixedTwo(Number(item.totalAmount)) }}</div>
        </div>
        <div class="line my-10px" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.stylistName || '-' }}</div>
          <div>行政经理审核: {{ item.adminManagerName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>供应商编码：{{ item.supplierCode || '-' }}</div>
          <div>供应商名称：{{ item.supplierName || '-' }}</div>
          <div>收款银行：{{ item.bankName || '-' }}</div>
          <div>银行账号：{{ item.bankCode || '-' }}</div>
        </div>
      </div>
    </div>
    <!--   新增弹窗  -->
    <LightReturnReceiptAddDialog
      v-if="dialog.visible && dialog.type === 0"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--   提交 -->
    <LightReturnReceiptChooseManager
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script setup lang="ts">
import LightReturnReceiptAddDialog from '@/views/material/components/dialog/LightReturnReceiptAddDialog.vue'
import LightReturnReceiptChooseManager from '@/views/material/components/dialog/LightReturnReceiptChooseManager.vue'
import { decorationOtherRetPaymentCheckButtonBusiness, decorationOtherRetPaymentRetPaymentShow } from '@/api/renovation'
import '@/views/material/styles/index.scss'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const data = reactive({
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  list: [],
  xzButton: false,
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'fail',
    4: 'complete',
    5: 'fail',
    7: 'complete',
    10: 'fail',
  },
})
const { dialog, list, xzButton, options } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}

async function getList() {
  const res = await decorationOtherRetPaymentRetPaymentShow({
    type,
    dealId,
    dealCode,
  })
  console.log(res)
  if (res.code === 200) {
    data.list = (res.data.otherRetPaymentResp || []).reverse()
    data.xzButton = res.data.xzButton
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
  ElMessageBox.confirm('是否继续操作!', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      decorationOtherRetPaymentCheckButtonBusiness({
        otherCode: item.otherCode,
        buttonType: type,
        dealCode,
        type,
      }).then((res) => {
        if (res.code === 200) {
          successMessage('操作成功')
          complete()
        }
      })
    })
    .catch(() => ({}))
}

function onCheckClick(item, type) {
  dialogChange({ visible: true, type: 1, details: { ...item, type } })
}
</script>
