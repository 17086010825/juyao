<!--
 * @Description: 轻辅物料付款单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-01 10:33:39
-->
<template>
  <div class="main-material-payment">
    <header class="header">
      <TitleBar>
        <template #title>轻辅物料付款单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="addBtn" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <div
      v-for="(item, index) in (list || []).length ? list : [{}]"
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="'primary'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
          <DotStatus :options="options" class="hz-ml20" :has-dot="false" :status="item.exaCode">
            {{ item.exaName }}
          </DotStatus>
        </div>
        <div class="btn-box hz-pr20">
          <!-- [1, 2, 4, 8, 16, 32, 64, 128]//1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核;128新增;修改256；撤销修改：512 出纳付款1024 期初2048 缴纳4096 支出8192-->
          <el-button v-if="getHexAuth(item.buttonFlag, 2)" type="primary" @click="onCheckClick(item, 0)"
            >提 交</el-button
          >
          <el-button v-if="getHexAuth(item.buttonFlag, 16)" type="primary" @click="onCheck(item, 2)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonFlag, 32)" type="warning" @click="onCheck(item, 1)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonFlag, 64)" type="warning" @click="onCheck(item, 4)">反审核</el-button>
          <el-button v-if="getHexAuth(item.buttonFlag, 4)" type="danger" plain @click="onDestroy(item, 3)"
            >作 废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonFlag, 1024)" type="success" @click="onCheckClick(item, 7)"
            >付 款</el-button
          >
          <el-button v-if="getHexAuth(item.buttonFlag, 262144)" type="success" @click="onCheckClick(item, 5)"
            >付首款</el-button
          >
          <el-button v-if="getHexAuth(item.buttonFlag, 524288)" type="success" @click="onCheckClick(item, 6)"
            >付尾款</el-button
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
        <div ref="tableRef" class="hz-p-col10">
          <el-table :data="item.decStatementList" class="hz-house-table" border>
            <el-table-column type="index" width="90px" label="序号" />
            <el-table-column prop="descriptionCode" min-width="130px" label="编码" />
            <el-table-column prop="descriptionName" min-width="90px" label="名称" />
            <el-table-column prop="specification" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.specification || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="thisReceivNum" align="right" min-width="90px" label="本次收料量">
              <template #default="{ row }">
                {{ toFixedTwo(row.thisReceivNum) }}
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
          <div>预付款: {{ toFixedTwo(Number(item.advanceAmount)) }}</div>
          <div>尾款: {{ toFixedTwo(Number(item.arrearsAmount)) }}</div>
          <div>抹零 {{ toFixedTwo(Number(item.roundAmount)) }}</div>
          <div>扣款: {{ toFixedTwo(Number(item.deductionAmount)) }}</div>
        </div>
        <div class="line" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.stylistName || '-' }}</div>
          <div>行政经理审核: {{ item.adminManagerName || '-' }}</div>
          <div>财务部审核: {{ item.financeName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>供应商编码：{{ item.supplierCode }}</div>
          <div>供应商名称：{{ item.supplierName }}</div>
          <div>付款银行：{{ item.payingBank }}</div>
          <div>银行账号：{{ item.bankCode }}</div>
        </div>
      </div>
    </div>
    <!--   新增弹窗  -->
    <LightPaymentAddVue
      v-if="dialog.visible && dialog.type === 0"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--   提交/付款 -->
    <LightPaymentSubmit
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script lang="ts" setup>
import LightPaymentAddVue from '@/views/material/components/dialog/lightPaymentAdd.vue'
import LightPaymentSubmit from '@/views/material/components/dialog/lightPaymentSubmit.vue'
import { decorationOtherPaymentExamineState, decorationOtherPaymentGetPaymentShow } from '@/api/renovation'
import '@/views/material/styles/index.scss'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'
import { getHexAuth } from '@/utils/material/utils'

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
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'fail',
    4: 'complete',
    5: 'fail',
    6: 'complete',
    7: 'complete',
    10: 'fail',
  },
  addBtn: false,
})
const { dialog, list, options, addBtn } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await decorationOtherPaymentGetPaymentShow({
    type,
    dealId,
    dealCode,
  })
  if (res.code === 200) {
    data.addBtn = res.data.buttonXZFlag
    data.list = res.data.decOtherPaymentVos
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
function onCheck(item, type1) {
  ElMessageBox.confirm('是否继续操作!', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      decorationOtherPaymentExamineState({
        dealCode,
        otherCode: item.otherCode,
        stateType: type1,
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

function onDestroy(item) {
  ElMessageBox.confirm('是否继续作废!', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      decorationOtherPaymentExamineState({
        dealCode,
        otherCode: item.otherCode,
        stateType: 3,
        type,
      }).then((res) => {
        if (res.code === 200) {
          successMessage('作废成功')
          complete()
        }
      })
    })
    .catch(() => ({}))
}

function onCheckClick(item, type) {
  dialogChange({ visible: true, type: 1, details: { ...item, type } })
}
function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}
</script>

<style scoped lang="scss"></style>
