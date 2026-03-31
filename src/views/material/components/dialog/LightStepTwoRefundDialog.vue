<!--
 * @Description: 轻辅退料单-新增 step2(选择物料)
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-27 10:44:19
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-09 10:24:51
-->
<template>
  <div>
    <el-dialog title="退料" :model-value="visible" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <el-tabs v-if="tabList.length > 0" v-model="activeTab" type="border-card">
          <el-tab-pane v-for="item in tabList" :key="item.value" :label="item.label" :name="item.value" />
        </el-tabs>
        <div class="header-search">
          <span>搜索：</span>
          <el-input v-model="searchContent" class="search-input" placeholder="编码/名称/品牌" clearable />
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
                row-key="receivingDetailId"
                :data="leftData"
                :max-height="440"
                @selection-change="onSelectionChange"
              >
                <el-table-column type="selection" width="50" reserve-selection />
                <el-table-column prop="descriptionCode" label="编码" min-width="120" />
                <el-table-column prop="descriptionName" label="名称" min-width="100" />
                <el-table-column prop="unit" label="单位" min-width="100" />
                <el-table-column prop="price" label="单价" min-width="80" />
                <el-table-column prop="specification" label="规/型" min-width="100" />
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
                <el-table-column prop="descriptionCode" label="编码" min-width="120" />
                <el-table-column prop="descriptionName" label="名称" min-width="80" />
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

const {
  globalData: { dealId, dealCode, type },
  state: { lightRefundBudget },
  ClearLightRefundBudget,
  SetLightRefundBudget,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  supplierId: {
    type: Number,
    default: null,
  },
  dealType: {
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
  delay: false,
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 收料单tab =>receivingCode
  allData: [],
  tabList: [], // 收料单tab
  searchContent: '', // 模糊匹配
  checkedList: [], // 左侧表格选中数据集合
  leftData: [],
  checkedRow: [],
  initLeftData: [],
  currentTags: [], // 当前选中的运费项
})

const {
  delay,
  visible,
  selectCostDialog,
  activeTab,
  allData,
  tabList,
  searchContent,
  checkedList,
  leftData,
  checkedRow,
  initLeftData,
  currentTags,
} = toRefs(data)

watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal) {
      console.log('-------------------------------')
      const currentCheckedRow = deepClone(data.checkedRow)

      // 手动切换checkbox选择状态
      tableLeft.value.clearSelection()
      initTabs()

      SetLightRefundBudget({
        key: `${oldVal}`,
        value: currentCheckedRow,
      })
      // 设置checkbox 选中状态
      const rows = lightRefundBudget[`${newVal}`] || []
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
    ClearLightRefundBudget()
  }
}
onCreated()

function initMaterial() {
  // 设置checkbox 选中状态
  const rows = lightRefundBudget[`${data.activeTab}`] || []
  rows.forEach((v, i) => {
    tableLeft.value.toggleRowSelection(v, true)
  })

  // 回显勾选信息
  data.checkedRow = rows
}

function getList() {
  const params = {
    type: props.dealType,
    dealCode: props.dealCode,
    supplierId: props.supplierId,
  }
  api
    .lightRefundDetailList(params)
    .then((res) => {
      if (res.code === 200) {
        data.delay = true
        data.allData = res.data || []
        initTabs()
      }
    })
    .catch(() => ({}))
}

function initTabs() {
  const queryData = data.allData || []
  const defaultTab = `${(queryData[0] || {}).receivingCode}`
  data.activeTab = data.activeTab || defaultTab
  data.tabList = queryData.map((v) => ({
    label: v.receivingCode,
    value: `${v.receivingCode}`,
  }))
  data.leftData = getCurrentTabData()
  data.initLeftData = deepClone(data.leftData) as any

  // 从合计页跳转回来
  if (props.type === 'continueAdd') {
    initMaterial()
  }
}

function getCurrentTabData() {
  const current = data.allData.filter((v) => v.receivingCode === data.activeTab) || []
  return (current[0] || {}).otherMaterialReceivedList || []
}

function onSelectionChange(row) {
  console.log('row:::', row)
  const current = []
  // 已勾选的数据rows
  row.forEach((v) => {
    const findObj = data.checkedRow.find((item) => item.otherMaterialsId === v.otherMaterialsId) || {}
    current.push({
      ...v,
      thisReturnNum: findObj.thisReturnNum || '',
      remarks: findObj.remarks || '',
    })
  })
  data.checkedRow = current
}

function onDelete(index, row) {
  data.checkedRow.splice(index, 1)
  const findRow = data.leftData.find((v) => v.otherMaterialsId === row.otherMaterialsId) || {}
  tableLeft.value.toggleRowSelection(findRow)
}

function onNext() {
  console.log('checkedRow::::', data.checkedRow)
  SetLightRefundBudget({
    key: `${data.activeTab}`,
    value: data.checkedRow,
  })

  emit('next', { type: 'add' })
}

function onSearch() {
  data.leftData = data.initLeftData || []
  const content = data.searchContent.trim() || ''
  console.log(content)
  const filterList = data.leftData.filter(
    (v) => v.descriptionCode.includes(content) || v.descriptionName.includes(content) || v.brand.includes(content)
  )
  data.leftData = content === '' ? getCurrentTabData() : filterList
}

function onCancel() {
  data.visible = false
  ClearLightRefundBudget()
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
