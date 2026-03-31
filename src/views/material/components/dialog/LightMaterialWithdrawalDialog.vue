<!--
 * @Description: 提料
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-26 09:52:49
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 15:24:33
-->
<template>
  <div>
    <el-dialog :model-value="$props.data.visible" title="提料" width="1200px" :before-close="onClose">
      <div class="main">
        <div class="table-box">
          <header class="table-box-search">
            <el-select v-model="searchValue">
              <el-option
                v-for="item in [
                  { name: '编码', code: 'descriptionCode' },
                  { name: '名称', code: 'descriptionName' },
                  { name: '供应商', code: 'supplierName' },
                  { name: '品牌', code: 'brand' },
                ]"
                :key="item.code"
                :value="item.code"
                :label="item.name"
              />
            </el-select>
            <el-input v-model="value" class="input" placeholder="编码/名称/供应商/品牌" />
            <el-button type="primary" @click="onSearch">查询</el-button>
          </header>
          <el-table
            ref="tableRef"
            :data="tableData"
            :max-height="500"
            row-key="descriptionId"
            class="hz-house-table el-table"
            @selection-change="handleSelectionChange"
          >
            <el-table-column type="selection" width="50px" />
            <el-table-column type="index" width="70px" label="序号" />
            <el-table-column prop="descriptionCode" min-width="140px" show-overflow-tooltip label="编码" />
            <el-table-column prop="descriptionName" min-width="120px" show-overflow-tooltip label="名称" />
            <el-table-column prop="budgetNum" min-width="90px" label="预算量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.budgetNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="specification" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.specification || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="supplierName" min-width="110px" label="供应商" />
            <el-table-column prop="brand" min-width="90px" label="品牌" />
          </el-table>
        </div>
        <div class="aside-choose">
          <div class="header">已选择 ({{ filterTableData.length }})</div>
          <div>
            <el-table :max-height="500" :data="filterTableData" class="hz-house-table" border>
              <el-table-column prop="descriptionCode" min-width="200px" label="编码" />
              <el-table-column prop="descriptionName" min-width="100px" label="名称" />
              <el-table-column min-width="60px" align="right" fixed="right" label="操作">
                <template #default="{ row }">
                  <el-link type="danger" @click="onDelete(row)">删除</el-link>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <template #footer>
        <div class="dialog-footer">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { decorationOtherGetBudgetingDetail, decorationOtherNewItem } from '@/api/renovation'
import { deepClone } from '@hz_org/utils'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'

import { nextTick, reactive, ref } from 'vue'

const {
  globalData: { dealId, dealCode, type },
  // eslint-disable-next-line camelcase
  state: { lightChainBucket_Data: storeData },
  // eslint-disable-next-line camelcase
  setLightChainBucket_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'commit'])

const tableRef = ref()

const data = reactive({
  tableData: [], // 所有数据
  initTableData: [],
  searchTableData: [], // 查询的数据
  filterTableData: [], // 已选数据
  searchValue: '',
  value: '',
  lastRows: [],
})
const { tableData, initTableData, searchTableData, filterTableData, searchValue, value, lastRows } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

function getList() {
  const queryData = {
    dealCode,
    type,
  }
  let request
  // 新增
  if (props.data.type === 0) {
    request = decorationOtherGetBudgetingDetail(queryData)
  }
  // 新增超预算
  if (props.data.type === 2) {
    request = decorationOtherNewItem(queryData)
  }
  request.then((res) => {
    if (res.code === 200) {
      data.tableData = res.data
      data.initTableData = deepClone(res.data) as any
      // 回显上一次已选中的数据
      setHistoryData()
    }
  })
}

function onSearch() {
  const rows = [...data.filterTableData]
  if (!data.value) {
    data.tableData = data.initTableData
  } else {
    data.tableData = data.initTableData.filter((e) => e[data.searchValue].toString().includes(data.value))
  }
  nextTick(() => {
    rows.forEach((data) => {
      const el = data.tableData.find((e) => e.descriptionId === data.descriptionId)
      if (el) {
        tableRef.value.toggleRowSelection(el, true)
      }
    })
    data.filterTableData = rows
  })
}

function onClose() {
  emit('close')
}

function onCommit() {
  setLightChainBucket_Data({
    key: props.data.type === 0 ? 'material' : 'budgetMaterial',
    value: data.filterTableData,
  })
  emit('commit')
}

function onDelete(row) {
  data.filterTableData.splice(
    data.filterTableData.findIndex((e) => e.descriptionId === row.descriptionId),
    1
  )
  tableRef.value.toggleRowSelection(
    data.tableData.find((e) => e.descriptionId === row.descriptionId),
    false
  )
}

function setHistoryData() {
  const rows = storeData[props.data.type === 2 ? 'budgetMaterial' : 'material'] || []
  nextTick(() => {
    rows.forEach((data) => {
      console.log(data)
      tableRef.value.toggleRowSelection(
        data.tableData.find((e) => e.descriptionId === data.descriptionId),
        true
      )
    })
    data.filterTableData = rows
  })
}

function handleSelectionChange(rows) {
  const chooseRows = []
  // rows是左侧table的数据
  rows.forEach((row) => {
    const chooseRow = data.filterTableData.find((e) => e.descriptionId === row.descriptionId) || {}
    chooseRows.push({
      ...row,
      ...chooseRow,
    })
  })
  console.log(chooseRows)
  const otherRows = data.filterTableData.filter(
    (e) => data.tableData.findIndex((v) => v.descriptionId === e.descriptionId) === -1
  )
  data.filterTableData = [...chooseRows, ...otherRows]
}
</script>

<style lang="scss" scoped>
.main {
  display: flex;
  grid-gap: 20px;

  .table-box {
    width: 0;
    flex-grow: 1;

    .table-box-search {
      padding-left: 30px;
      height: 50px;
      display: flex;
      align-items: center;
      grid-gap: 20px;

      > .input {
        width: 300px;
      }
    }

    .el-table {
      border: 1px solid #d0d6df;
    }
  }

  .aside-choose {
    width: 400px;
    border: 1px solid #d0d6df;

    .header {
      text-indent: 1em;
      height: 50px;
      font-size: 14px;
      line-height: 50px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: #191d26;
    }
  }
}
</style>
