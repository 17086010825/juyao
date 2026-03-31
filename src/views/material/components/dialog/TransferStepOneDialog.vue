<!--
 * @Description: 调拨单-新增调出单 step1
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-02-09 14:07:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-10 17:23:14
-->
<template>
  <div>
    <el-dialog :title="title" :model-value="visible" :before-close="onCancel" top="10vh" width="1260px">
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
          <div id="table-left">
            <el-table
              ref="tableLeft"
              class="hz-house-table"
              row-key="recDetailId"
              :data="leftData"
              :max-height="440"
              @select="onSelected"
            >
              <el-table-column type="selection" width="50" reserve-selection align="center" />
              <el-table-column prop="materialsCode" label="编码" min-width="120" />
              <el-table-column prop="materialsName" label="名称" min-width="100" />
              <el-table-column prop="goodsUnit" label="单位" min-width="100" />
              <el-table-column prop="recPrice" label="单价" min-width="80" />
              <el-table-column prop="goodsModel" label="规/型" min-width="100" />
              <el-table-column prop="brand" label="品牌" min-width="100" />
            </el-table>
          </div>
        </div>
        <div class="content-right">
          <div class="right-tip">已选择({{ transferMaterialList.length }})</div>
          <TableBox :height="440" :has-header="false" :has-footer="false">
            <div id="table-right" ref="tableRight">
              <el-table class="hz-house-table" :data="transferMaterialList" :max-height="440">
                <el-table-column width="60" type="index" label="序号" />
                <el-table-column prop="materialsCode" label="编码" min-width="120" />
                <el-table-column prop="materialsName" label="名称" min-width="80" />
                <el-table-column label="操作" min-width="80">
                  <template #default="scope">
                    <el-link type="primary" @click="onDelete(scope.row)">删除</el-link>
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </TableBox>
        </div>
      </section>
      <template #footer>
        <footer class="plr32 hz-flex-row-between">
          <div>
            <el-button type="primary" :loading="submitLoading" @click="$emit('selectTransfer', baseData.failInto)"
              >选择调入方</el-button
            >
            <span v-if="transferMaterialInfo.inDealCode" class="hz-ml10"
              >调入方合同编号：{{ transferMaterialInfo.inDealCode }}</span
            >
          </div>
          <div>
            <el-button @click="onCancel">取消</el-button>
            <el-button type="primary" :loading="loading" @click="onNext">确定</el-button>
          </div>
        </footer>
      </template>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: { transferMaterial, transferMaterialList, transferMaterialInfo },
  ClearLightRefundBudget,
  ClearTransferMaterial,
  SetTransferCheckedList,
  SetTransferMaterialInfo,
  SetTransferMaterial,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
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

const tableLeft = ref()

const data = reactive({
  visible: true,
  selectCostDialog: false,
  activeTab: '', // 收料单tab =>receivingCode
  baseData: {}, // 收料数据
  tabList: [], // 收料单tab
  searchContent: '', // 模糊匹配
  checkedList: [], // 左侧表格选中数据集合
  leftData: [],
  echoVOList: [],
  currentTags: [], // 当前选中的运费项
})
const { visible, selectCostDialog, activeTab, baseData, tabList, searchContent, checkedList, leftData, currentTags } =
  toRefs(data)
const title = computed(() => {
  return props.type === 'main' ? '新增主材调出单' : '新增轻辅调出单'
})

watch(
  () => data.activeTab,
  (newVal, oldVal) => {
    if (newVal && oldVal) {
      initTabs()
      data.leftData.forEach((v) => {
        const find = transferMaterialList.find((child) => child.recDetailId === v.recDetailId)
        if (find) {
          tableLeft.value.toggleRowSelection(v, true)
        } else if (transferMaterialList.length === 0) {
          tableLeft.value.toggleRowSelection(v, false)
        }
      })
    }
  }
)

async function onCreated() {
  // 首次新增将store置空，防止store缓存
  if (['main', 'light'].includes(props.type)) {
    ClearTransferMaterial()
    SetTransferCheckedList([])
    SetTransferMaterialInfo({})
    await SetTransferMaterial({
      addType: props.type === 'main' ? 1 : 2,
    })
  }

  getList()
}
onCreated()

function initMaterial() {
  data.leftData.forEach((v) => {
    const find = transferMaterialList.find((child) => child.recDetailId === v.recDetailId)
    if (find) {
      tableLeft.value.toggleRowSelection(v, true)
    } else if (transferMaterialList.length === 0) {
      tableLeft.value.clearSelection()
    }
  })
}

function getList() {
  const params = {
    dealType: props.dealType,
    dealCode: props.dealCode,
    allocationType: transferMaterial.addType,
  }
  api.transferMaterialDetailList(params).then((res) => {
    if (res.code === 200) {
      const data1 = res.data || {}
      data.baseData = data1
      data.echoVOList = data1.echoVOList || []
      initTabs()
    }
  })
}

function initTabs() {
  const echoVOList = data.echoVOList
  const defaultTab = `${(echoVOList[0] || {}).recCode}`
  data.activeTab = data.activeTab || defaultTab
  data.tabList = echoVOList.map((v) => ({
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
  const current = data.echoVOList.filter((v) => v.recCode === data.activeTab) || []
  return (current[0] || {}).detailVOList || []
}

function onSelected(selection, row) {
  const current = []
  selection.forEach((v) => {
    const findObj = transferMaterialList.find((item) => item.recDetailId === v.recDetailId) || {}
    current.push({
      ...v,
      allocationNum: findObj.allocationNum || '',
      remark: findObj.remark || '',
    })
  })
  SetTransferCheckedList(current)
}

function onDelete(row) {
  const findRow = data.leftData.find((v) => v.recDetailId === row.recDetailId)
  if (findRow) {
    tableLeft.value.toggleRowSelection(findRow)
  }
  const transferMaterialList1 = deepClone(transferMaterialList) as any
  const index = transferMaterialList1.findIndex((v) => v.recDetailId === row.recDetailId)
  transferMaterialList1.splice(index, 1)
  SetTransferCheckedList(transferMaterialList1)
}

function onNext() {
  if (!transferMaterialInfo.inDealCode) {
    return errorMessage('请先选择调入方!')
  }
  emit('next', { type: 'add', baseData: data.baseData })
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
  .hz-house-table .el-table-column--selection .cell {
    &:first-child {
      padding-left: 0 !important;
    }
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
</style>
