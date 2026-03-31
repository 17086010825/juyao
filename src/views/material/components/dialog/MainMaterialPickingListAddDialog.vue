<template>
  <div>
    <el-dialog v-model="visible" title="提料" width="1200px" :before-close="onClose">
      <div class="material-main">
        <div class="material-table-box">
          <header class="table-box-search">
            <el-select v-model="searchValue">
              <el-option
                v-for="item in [
                  { name: '编码', code: 'materialsCode' },
                  { name: '名称', code: 'materialsName' },
                  { name: '供应商', code: 'supplierName' },
                  { name: '品牌', code: 'brandName' },
                ]"
                :key="item.code"
                :value="item.code"
                :label="item.name"
              />
            </el-select>
            <el-input v-model="value" />
            <el-button type="primary" @click="onSearch">查询</el-button>
          </header>
          <div class="el-table">
            <el-table
              ref="tableRef"
              :data="tableData"
              class="hz-house-table"
              :max-height="500"
              :row-key="rowKey"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" fixed width="40px" />
              <el-table-column type="index" width="60px" fixed label="序号" />
              <el-table-column show-overflow-tooltip fixed prop="materialsCode" min-width="130px" label="编码" />
              <el-table-column show-overflow-tooltip prop="materialsName" min-width="110px" label="名称" />
              <el-table-column show-overflow-tooltip prop="supplierName" min-width="90px" label="供应商" />
              <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
              <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型" />
              <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
              <el-table-column show-overflow-tooltip prop="budgetAmount" min-width="90px" label="预算量" />
              <el-table-column show-overflow-tooltip prop="unitPrice" min-width="90px" label="单价" />
              <el-table-column show-overflow-tooltip prop="amount" min-width="90px" label="金额" />
              <!--              <el-table-column show-overflow-tooltip prop="remark" min-width="90px" label="备注" />-->
            </el-table>
          </div>
        </div>
        <div class="aside-choose">
          <div class="header">已选择 ({{ chooseTableData.length }})</div>
          <div>
            <el-table :max-height="540" :data="chooseTableData" class="hz-house-table" border>
              <el-table-column prop="materialsCode" show-overflow-tooltip min-width="90px" label="编码" />
              <el-table-column prop="materialsName" show-overflow-tooltip min-width="90px" label="名称" />
              <el-table-column show-overflow-tooltip min-width="90px" label="操作">
                <template #default="scope">
                  <el-link type="primary" @click="onDelete(scope)">删 除</el-link>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <template #footer>
        <footer class="hz-pr30 hz-pt40">
          <el-button type="" @click="onClose">取 消</el-button>
          <el-button type="primary" @click="commit">确 定</el-button>
        </footer>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/addMaterialDialog.scss'
import { deepClone } from '@hz_org/utils'
import useMaterialStore from '@/views/material/store'
import { mainCarryAddEcho, mainCarryAddGoodsList } from '@/api/renovation'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close', 'complete'])

const state = reactive<Partial<any>>({
  initData: [],
  tableData: [],
  rowKey: '',
  chooseTableData: [],
  searchValue: 'materialsCode',
  value: '',
})
const { initData, tableData, rowKey, chooseTableData, searchValue, value } = toRefs(state)

const visible = ref()

watchEffect(() => {
  visible.value = props.data.visible
})

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
  SET_MAIN_PICKING_DATA,
} = useMaterialStore()
const { mainPicking_Data: storeData } = storeState
const tableRef = ref()
state.rowKey = props.data.type === 3 ? 'materialsCode' : 'budgetDetailId'

async function getList() {
  const rows = storeData[state.rowKey] || []
  let request
  const data = {
    dealId,
    dealType: type,
    dealCode,
  }
  if ([1, 4].includes(props.data.type)) {
    request = mainCarryAddEcho
  }
  if (props.data.type === 3) {
    request = mainCarryAddGoodsList
  }
  const res = await request(data)
  if (res.code === 200) {
    state.tableData = res.data
    state.initData = deepClone(res.data)
    nextTick(() => {
      rows.forEach((e) => {
        const el = state.tableData.find((v: any) => v[state.rowKey] === e[state.rowKey])
        if (el) {
          tableRef.value.toggleRowSelection(el, true)
        }
      })
      state.chooseTableData = rows
    })
  }
  return res
}

function onSearch() {
  const rows = state.chooseTableData
  state.tableData = state.initData.filter((e) => {
    return String(e[state.searchValue]).includes(state.value)
  })
  nextTick(() => {
    rows.forEach((e) => {
      const el = state.tableData.find((v) => v[state.rowKey] === e[state.rowKey])
      if (el) {
        tableRef.value.toggleRowSelection(el, true)
      }
    })
    state.chooseTableData = rows
  })
}
// 关闭弹窗
function onClose() {
  SET_MAIN_PICKING_DATA('clear')
  emits('close')
}
// 提交
function commit() {
  SET_MAIN_PICKING_DATA({
    key: state.rowKey,
    value: state.chooseTableData,
  })
  emits('complete', state.chooseTableData)
}
// 勾选时触发
function handleSelectionChange(rows) {
  const arr = []
  rows.forEach((e) => {
    const el = state.chooseTableData.find((v) => v[state.rowKey] === e[state.rowKey]) || {}
    if (el) {
      arr.push({
        ...e,
        ...el,
      })
    }
  })
  // 右侧列表中的数据 在table中不存在的数据需要加上
  const otherRows = state.chooseTableData.filter(
    (e) => state.tableData.findIndex((v) => v[state.rowKey] === e[state.rowKey]) === -1
  )
  state.chooseTableData = [...arr, ...otherRows]
}
// 删除已勾选的
function onDelete({ row }) {
  const index = state.chooseTableData.findIndex((e) => e[state.rowKey] === row[state.rowKey])
  state.chooseTableData.splice(index, 1)
  tableRef.value.toggleRowSelection(
    state.tableData.find((e) => e[state.rowKey] === row[state.rowKey]),
    false
  )
}
getList()
</script>

<style scoped lang="scss"></style>
