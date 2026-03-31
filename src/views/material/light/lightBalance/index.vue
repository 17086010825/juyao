<!--
 * @Description: 轻辅-轻辅结算单
 * @Version: 1.0
 * @Author: 吴东与
 * @Date: 2022-01-25 10:43:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:53:03
-->
<template>
  <div>
    <!--    header-->
    <header class="">
      <TitleBar>
        <template #title>轻辅结算单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="addBtn" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <!--    show default-->
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期: {{ '' }}</div>
        <div>单据编号: {{ '' }}</div>
        <div>合同编号: {{ '' }}</div>
        <div>工程地址: {{ '' }}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="table-box">
        <el-table :data="tableData" class="hz-house-table" :height="500" border>
          <el-table-column type="index" width="90px" label="序号" />
          <el-table-column prop="AAAA" min-width="90px" label="编码" />
          <el-table-column prop="AAAA" min-width="90px" label="名称" />
          <el-table-column prop="AAAA" min-width="90px" label="品牌" />
          <el-table-column prop="AAAA" min-width="90px" label="规/型" />
          <el-table-column prop="AAAA" min-width="90px" label="单位" />
          <el-table-column prop="AAAA" min-width="90px" label="送货数量" />
          <el-table-column prop="AAAA" min-width="90px" label="备注" />
          <el-table-column prop="AAAA" min-width="90px" label="操作" />
        </el-table>
      </div>
      <div class="line" />
      <div class="flex">
        <div>制单人: {{ '' }}</div>
      </div>
    </div>
    <!--   main -->
    <main v-else class="main">
      <div
        v-for="(item, index) in list"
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
            <el-button v-if="getHexAuth(item.buttonCode, 256)" type="" plain @click="onUpdateClick(item)"
              >修 改</el-button
            >
            <el-button v-if="getHexAuth(item.buttonCode, 4)" type="danger" plain @click="onCheck(item, 3)"
              >作 废</el-button
            >
          </div>
        </header>
        <div class="bill">
          <div class="flex hz-mt20">
            <div>单据日期: {{ item.documentTime || '-' }}</div>
            <div>单据编号: {{ item.code || '-' }}</div>
            <div>合同编号: {{ item.dealCode || '-' }}</div>
            <div>工程地址: {{ item.site || '-' }}</div>
          </div>
          <div class="weight-line" />
          <div class="line" />
          <div ref="tableRef" class="hz-p-col10">
            <el-table :data="item.statementDetailList" class="hz-house-table" border>
              <el-table-column type="index" width="90px" label="序号" />
              <el-table-column prop="descriptionCode" min-width="130px" label="编码" />
              <el-table-column prop="descriptionName" min-width="90px" label="名称" />
              <el-table-column prop="brand" min-width="90px" label="品牌" />
              <el-table-column prop="specification" min-width="90px" label="规/型">
                <template #default="{ row }">
                  {{ row.specification || '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="unit" min-width="90px" label="单位" />
              <el-table-column prop="receivingNum" align="right" min-width="90px" label="送货数量">
                <template #default="{ row }">
                  {{ toFixedTwo(row.receivingNum) }}
                </template>
              </el-table-column>
              <el-table-column prop="remarks" min-width="90px" label="备注" />
            </el-table>
            <div class="material-total">
              <div>合计金额:{{ toFixedTwo(item.totalAmount) }}</div>
              <div>预付款金额:{{ toFixedTwo(item.payAmount) }}</div>
              <div>应收金额:{{ toFixedTwo(item.receAmount) }}</div>
            </div>
          </div>
          <div class="line" />
          <div class="flex hz-h50">
            <div>制单人: {{ item.stylistName || '-' }}</div>
          </div>
          <div class="flex material-bill-bottom hz-h65">
            <div>供应商编码：{{ item.supplierCode }}</div>
            <div>供应商名称：{{ item.supplierName }}</div>
          </div>
        </div>
      </div>
    </main>
    <!--    components-->
    <!--   新增1 -->
    <LightClosingAddFirst
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="onNext"
    />
    <!--    新增2-->
    <LightClosingAddSecond
      v-if="dialog.type === 2 && dialog.visible"
      :data="dialog"
      :dialog-type="dialogType"
      @close="onClose"
      @complete="onSaveFinished"
      @add="onPrev"
    />
  </div>
</template>

<script lang="ts" setup>
import {
  decorationOtherStatementAddAndModifyShow,
  decorationOtherStatementChoiceInfo,
  decorationOtherStatementShowOtherStatement,
} from '@/api/renovation'
import LightClosingAddFirst from '@/views/material/components/dialog/LightClosingAddFirst.vue'
import LightClosingAddSecond from '@/views/material/components/dialog/LightClosingAddSecond.vue'
import { getHexAuth } from '@/utils/material/utils'
import '@/views/material/styles/billCard.scss'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
  // eslint-disable-next-line camelcase
  setLightClosing_Data,
} = useMaterialStore()

const data = reactive({
  list: [],
  dialogType: 0,
  tableData: [],
  addBtn: false,
  dialog: {
    visible: false,
    type: 0,
    details: {},
  },
  options: {
    0: 'wait',
  },
})
const { list, dialogType, tableData, addBtn, dialog, options } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await decorationOtherStatementShowOtherStatement({
    dealCode,
    type,
  })
  if (res.code === 200) {
    data.addBtn = res.data.buttonXZ
    data.list = (res.data.statementVoList || []).reverse()
  }
  return res
}

function dialogChange({ visible, type, details = {} }) {
  data.dialog.visible = visible
  data.dialog.details = details
  data.dialog.type = type
}

function onClose() {
  setLightClosing_Data('clear')
  data.dialog.visible = false
  data.dialog.details = {}
}

function openAddDialog() {
  data.dialogType = 0
  dialogChange({ visible: true, type: 1 })
}

function onSaveFinished() {
  onClose()
  getList()
}

function onNext() {
  dialogChange({ visible: true, type: 2 })
}

function onPrev() {
  dialogChange({ visible: true, type: 1 })
}

function onCheck(data, type) {
  if (type === 3) {
    ElMessageBox.confirm('是否继续操作!', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await decorationOtherStatementChoiceInfo({
          buttonFlag: type,
          dealCode,
          otherCode: data.code,
          type,
        })
        if (res.code === 200) {
          successMessage('操作成功')
          await getList()
        }
      })
      .catch(() => ({}))
  }
}

async function onUpdateClick(row) {
  const res = await decorationOtherStatementAddAndModifyShow({
    actionType: 2,
    dealCode,
    otherCode: row.code,
    type,
  })
  if (res.code === 200) {
    data.dialogType = 1
    // 将回显的数据存到缓存中
    await setLightClosing_Data({
      key: 'material',
      value: res.data.statementDetailList,
    })
    // 存储修改的信息
    await setLightClosing_Data({
      key: 'updateInfo',
      value: row,
    })
    dialogChange({ visible: true, type: 2, details: row })
  }
}
</script>
