<!--
 * @Description: 主材退料单-退料-step2(勾选物料)
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-24 13:02:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-07 16:18:46
-->
<template>
  <div>
    <el-dialog v-model="visible" title="退料" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <el-tabs v-if="tabList.length > 0" v-model="activeTab" type="border-card">
          <el-tab-pane v-for="item in tabList" :key="item.value" :label="item.label" :name="item.value" />
        </el-tabs>
        <div class="header-search">
          <span>搜索：</span>
          <el-input v-model="searchContent" class="search-input" placeholder="编码/名称/供应商/品牌" clearable />
          <el-button type="primary" class="search-btn" @click="onSearch">查询</el-button>
        </div>
      </header>

      <section class="content">
        <div class="content-left">
          <TableBox :height="440" :has-header="false" :has-footer="false">
            <div id="table-left">
              <el-table
                ref="tableLeft"
                class="hz-house-table"
                row-key="recId"
                :data="leftData"
                :max-height="440"
                @selection-change="onSelectionChange"
              >
                <el-table-column type="selection" width="50" reserve-selection />
                <el-table-column prop="materialsCode" label="编号" min-width="120" />
                <el-table-column prop="materialsName" label="名称" min-width="100" />
                <el-table-column prop="goodsUnit" label="单位" min-width="100" />
                <el-table-column prop="recPrice" label="单价" min-width="80" />
                <el-table-column prop="goodsModel" label="规/型" min-width="100" />
                <el-table-column prop="brand" label="品牌" min-width="100" />
              </el-table>
            </div>
          </TableBox>
        </div>
        <div class="content-right">
          <div class="right-tip">已选择({{ checkedRow.length }})</div>
          <TableBox :height="440" :has-header="false" :has-footer="false">
            <div id="table-right" ref="tableRight">
              <el-table class="hz-house-table" :data="checkedRow" :max-height="440">
                <el-table-column width="60" type="index" label="序号" />
                <el-table-column prop="materialsCode" label="编码" min-width="120" />
                <el-table-column prop="materialsName" label="名称" min-width="80" />
                <el-table-column label="操作" min-width="80">
                  <template #default="scope">
                    <el-link type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </TableBox>
        </div>
      </section>
      <template #footer>
        <footer class="plr32">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onNext">确定</el-button>
        </footer>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: { mainRefundBudget },
  SetMainRefundBudgetObj,
  SetMainRefundBudget,
  ClearLightWorkerBudget,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    required: true,
  },
  budgetId: {
    type: [String, Number],
    required: true,
  },
  supplierCode: {
    type: [String, Number],
    required: true,
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['next', 'cancel'])

const tableLeft = ref(null)

const data = reactive({
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 收料单tab =>recCode
  allData: [],
  tabList: [], // 收料单tab
  searchContent: '', // 模糊匹配
  checkedList: [], // 左侧表格选中数据集合
  leftData: [],
  checkedRow: [],
  currentTags: [], // 当前选中的运费项
})

const {
  visible,
  selectCostDialog,
  activeTab,
  allData,
  tabList,
  searchContent,
  checkedList,
  leftData,
  checkedRow,
  currentTags,
} = toRefs(data)

watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal) {
      const currentCheckedRow = deepClone(data.checkedRow)

      // 手动切换checkbox选择状态
      tableLeft.value.clearSelection()
      initTabs()

      SetMainRefundBudget({
        key: `${oldVal}`,
        value: currentCheckedRow,
      })
      // 设置checkbox 选中状态
      const rows = mainRefundBudget[`${newVal}`] || []
      rows.forEach((v, i) => {
        tableLeft.value.toggleRowSelection(v, true)
      })

      // 回显勾选信息
      data.checkedRow = rows
    }
  }
)

async function onCreated() {
  getList()

  // 首次新增将store置空，防止store缓存
  if (props.type === 'firstAdd') {
    SetMainRefundBudgetObj({})
  }
}
onCreated()

function initMaterial() {
  // 设置checkbox 选中状态
  const rows = mainRefundBudget[`${data.activeTab}`] || []
  rows.forEach((v, i) => {
    tableLeft.value.toggleRowSelection(v, true)
  })

  // 回显勾选信息
  data.checkedRow = rows
}

function getList() {
  api
    .mainRefundDetailList({
      budgetId: props.budgetId,
      supplierCode: props.supplierCode,
      dealType: type,
      dealCode: props.dealCode,
    })
    .then((res) => {
      if (res.code === 200) {
        const resData = res.data || []
        data.allData = resData
        initTabs()
      }
    })
}

function initTabs() {
  const queryData = data.allData || []
  const defaultTab = `${(queryData[0] || {}).recCode}`
  data.activeTab = data.activeTab || defaultTab
  data.tabList = queryData.map((v) => ({
    label: v.recCode,
    value: `${v.recCode}`,
  }))
  data.leftData = getCurrentTabData()

  // 从合计页跳转回来
  if (props.type === 'continueAdd') {
    initMaterial()
  }
}

function getCurrentTabData() {
  const current = data.allData.filter((v) => v.recCode === data.activeTab) || []
  return (current[0] || {}).returnDetailEchoList || []
}

function onSelectionChange(row) {
  data.checkedRow = row // [...data.checkedRow, ...row]
}

function onDelete(index, row) {
  data.checkedRow.splice(index, 1)
  // 手动切换checkbox选择状态
  tableLeft.value.toggleRowSelection(row)
}

function onNext() {
  SetMainRefundBudget({
    key: `${data.activeTab}`,
    value: data.checkedRow,
  })

  emit('next', { type: 'add' })
}

function onSearch() {
  const content = data.searchContent || ''
  const filterList = data.leftData.filter(
    (v) => v.materialsCode.includes(content) || v.materialsName.includes(content) || v.brand.includes(content)
  )
  data.leftData = content === '' ? getCurrentTabData() : filterList
}

function onCancel() {
  data.visible = false
  ClearLightWorkerBudget()
  emit('cancel')
}
</script>
<style lang="scss" scoped>
header {
  margin-bottom: 10px;
  .header-search {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-top: 10px;
    span {
      display: inline-block;
      width: 50px;
    }
    .search-input {
      width: 300px;
      margin-right: 10px;
    }
    .search-btn {
      padding-left: 20px;
    }
  }
}
.content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  .content-left {
    min-width: 680px;
    margin-right: 10px;
  }
  .content-right {
    position: relative;
    width: 500px;
    .right-tip {
      position: absolute;
      top: -42px;
      left: 0;
      border: 1px solid #ccc;
      width: 100%;
      padding: 13px 10px;
      border-bottom: none;
      font-weight: bold;
    }
    .cost-detail {
      .cost-label {
        padding: 10px 0;
      }
      .cost-detail-box {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        .detail-area {
          border: 1px solid #ccc;
          padding: 8px;
          width: 420px;
          height: 84px;
          overflow: auto;
          span {
            margin-right: 6px;
            margin-bottom: 4px;
          }
        }
      }
    }
  }
}

:deep() {
  .el-tabs__item {
    width: 140px !important;
  }
  .el-dialog__header {
    padding: 16px 32px !important;
  }
  .el-dialog__body {
    padding-bottom: 14px !important;
  }
  .content-right .table-box {
    padding-bottom: 0 !important;
  }
  .hz-house-table td {
    padding: 8px 0;
  }
  .hz-house-table th div.cell {
    &:first-child {
      text-align: center !important;
    }
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
</style>
