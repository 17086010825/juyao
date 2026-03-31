<!--
 * @Description: 主材结算单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:55:32
-->
<template>
  <div>
    <!--    header-->
    <header class="">
      <TitleBar>
        <template #title>主材结算单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="true" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <!--    show default-->
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期: {{}}</div>
        <div>单据编号: {{}}</div>
        <div>合同编号: {{}}</div>
        <div>工程地址: {{}}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="hz-p-col10 table-box">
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
            <span class="ord" :class="checkOptions[item.status] || 'primary'"
              >NO.{{ (index + 1).toString().padStart(2, '0') }}</span
            >
            <span>
              <slot
                v-if="checkStatusEnum.findIndex((e) => String(e.code) === String(item.status)) !== -1"
                name="header-check-status"
              >
                <StatusBar :status="item.status" :options="checkOptions">
                  {{ (checkStatusEnum.find((e) => String(e.code) === String(item.status)) || {}).label || '待提交' }}
                </StatusBar>
              </slot>
            </span>
          </div>
          <div class="btn-box hz-pr20">
            <el-button v-if="getHexAuth(item.buttonCode, 4)" type="" plain @click="onUpdateClick(item)"
              >修 改</el-button
            >
            <el-button v-if="getHexAuth(item.buttonCode, 1)" type="primary" @click="onCheck(item, 1)">提 交</el-button>
            <el-button v-if="getHexAuth(item.buttonCode, 2)" type="danger" plain @click="onCheck(item, 2)"
              >作 废</el-button
            >
          </div>
        </header>
        <div class="bill">
          <div class="flex hz-mt20">
            <div>单据日期: {{ item.submitTime || '-' }}</div>
            <div>单据编号: {{ item.accountsCode || '-' }}</div>
            <div>合同编号: {{ item.dealCode || '-' }}</div>
            <div>工程地址: {{ item.address || '-' }}</div>
          </div>
          <div class="weight-line" />
          <div class="line" />
          <div ref="tableRef" class="hz-p-col10">
            <el-table :data="item.accDetailListVOList" class="hz-house-table" border>
              <el-table-column type="index" width="90px" label="序号" />
              <el-table-column prop="materialsCode" min-width="130px" label="编码" />
              <el-table-column prop="materialsName" min-width="90px" label="名称" />
              <el-table-column prop="brandName" min-width="90px" label="品牌" />
              <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
              <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
              <el-table-column prop="recNum" align="right" min-width="90px" label="送货数量">
                <template #default="{ row }">
                  {{ toFixedTwo(row.recNum) }}
                </template>
              </el-table-column>
              <el-table-column prop="accPrice" min-width="90px" align="right" label="单价">
                <template #default="{ row }">
                  {{ toFixedTwo(row.accPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="remark" min-width="90px" label="备注" />
            </el-table>
          </div>
          <div class="line" />
          <div class="flex hz-h50">
            <div>制单人: {{ item.submitName || '-' }}</div>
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
    <MainMaterialClosingAddFirst
      v-if="dialog.type === 1 && dialog.visible"
      :dialog-type="dialogType"
      :data="dialog"
      @close="onClose"
      @complete="onNext"
    />
    <!--    新增2-->
    <MainMaterialClosingAddSecond
      v-if="dialog.type === 2 && dialog.visible"
      :data="dialog"
      :dialog-type="dialogType"
      @close="onClose"
      @complete="onSaveFinished"
      @add="onPrev"
    />
  </div>
</template>

<script setup lang="ts">
import MainMaterialClosingAddFirst from '@/views/material/components/dialog/MainMaterialClosingAddFirst.vue'
import MainMaterialClosingAddSecond from '@/views/material/components/dialog/MainMaterialClosingAddSecond.vue'
import { mainAccountsCancel, mainAccountsGetEditEcho, mainAccountsList, mainAccountsSubmit } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/billCard.scss'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import { toFixedTwo } from '@/utils/utils'

const {
  globalData: { dealId, dealCode, type },
  // eslint-disable-next-line camelcase
  setMainMaterialClosing_Data,
} = useMaterialStore()

const data = reactive({
  list: [],
  dialogType: 0,
  tableData: [],
  dialog: {
    visible: false,
    type: 0,
    details: {},
  },
  checkStatusEnum: [
    { code: '0', label: '已保存' },
    // { code: '1', label: '已提交' },
    { code: '2', label: '作废' },
  ],
  checkOptions: {
    0: 'primary',
    // '1': 'primary',
    2: 'danger',
  },
})

const { list, dialogType, tableData, dialog, checkStatusEnum, checkOptions } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await mainAccountsList({
    dealCode,
    dealType: type,
  })
  if (res.code === 200) {
    data.list = (res.data || []).reverse()
  }
  return res
}

function dialogChange({ visible, type, details = {} }) {
  data.dialog.visible = visible
  data.dialog.details = details
  data.dialog.type = type
}

function onClose() {
  setMainMaterialClosing_Data('clear')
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
  if ([2].includes(type)) {
    ElMessageBox.confirm('是否继续作废!', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await mainAccountsCancel({
          accountsCode: data.accountsCode,
        })
        if (res.code === 200) {
          successMessage('作废成功')
          await getList()
        }
      })
      .catch(() => ({}))
  }
  if ([1].includes(type)) {
    ElMessageBox.confirm('是否继续提交!', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await mainAccountsSubmit({ accId: data.id })
        if (res.code === 200) {
          successMessage('提交成功')
          await getList()
        }
      })
      .catch(() => ({}))
  }
}

async function onUpdateClick(row) {
  const res = await mainAccountsGetEditEcho({
    accountsCode: row.accountsCode,
  })
  if (res.code === 200) {
    data.dialogType = 1
    // 将回显的数据存到缓存中
    await setMainMaterialClosing_Data({
      key: 'material',
      value: res.data.accountsDetailVOList,
    })
    // 存储修改的信息
    await setMainMaterialClosing_Data({
      key: 'updateInfo',
      value: res.data,
    })
    dialogChange({ visible: true, type: 2 })
  }
}
</script>
