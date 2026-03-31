<!--
 * @Description: 轻辅收料单-新增 step1
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 08:40:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-08 14:54:29
-->
<template>
  <div>
    <el-dialog title="新增收料" :model-value="visible" :before-close="onCancel" top="10vh" width="1260px">
      <header>
        <div class="header-search">
          <span>搜索：</span>
          <el-input v-model="searchContent" class="search-input" placeholder="编码/名称/品牌" clearable />
          <el-button type="primary" class="search-btn" @click="onSearch">查询</el-button>
        </div>
      </header>

      <section class="content">
        <div class="content-left">
          <TableBox :height="440" :has-header="false" :has-footer="false">
            <div id="table-left1">
              <el-table
                ref="tableLeft"
                class="hz-house-table"
                row-key="otherMaterialsId"
                :data="leftData"
                :max-height="440"
                @selection-change="onSelectionChange"
              >
                <el-table-column type="selection" width="50" reserve-selection />
                <el-table-column prop="descriptionCode" label="编码" min-width="130" />
                <el-table-column prop="descriptionName" label="名称" min-width="100" />
                <el-table-column prop="brand" label="品牌" min-width="100" />
                <el-table-column prop="specification" label="规/型" min-width="100" />
                <el-table-column prop="unit" label="单位" min-width="100" />
                <el-table-column prop="budgetNum" label="预算量" min-width="80" />
                <el-table-column prop="applyOtherNum" label="已提量" min-width="80" />
                <el-table-column prop="remarks" label="备注" min-width="80" />
              </el-table>
            </div>
          </TableBox>
        </div>
        <div class="content-right">
          <div class="right-tip">已选择({{ checkedRow.length }})</div>

          <div id="table-right" ref="tableRight">
            <el-table class="hz-house-table" row-key="otherMaterialsId" :data="checkedRow" :max-height="440">
              <el-table-column width="60" type="index" label="序号" align="center" />
              <el-table-column prop="descriptionCode" label="编码" min-width="120" />
              <el-table-column prop="descriptionName" label="名称" min-width="80" />
              <el-table-column label="操作" min-width="80">
                <template #default="scope">
                  <el-link type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
                </template>
              </el-table-column>
            </el-table>
          </div>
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
import { errorMessage } from '@/utils/message'

const {
  state: { lightReceipt },
  ClearLightReceipt,
  SetLightReceipt,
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

const tableLeft = ref(null)

const data = reactive({
  visible: true,
  selectCostDialog: false,
  allData: [],
  searchContent: '', // 模糊匹配
  checkedList: [], // 左侧表格选中数据集合
  leftData: [],
  checkedRow: [],
  currentTags: [], // 当前选中的运费项
})
const { visible, selectCostDialog, allData, searchContent, checkedList, leftData, checkedRow, currentTags } =
  toRefs(data)

function onCreated() {
  getList()

  // 首次新增将store置空，防止store缓存
  if (props.type === 'firstAdd') {
    ClearLightReceipt()
  }
}
onCreated()

function initMaterial() {
  // 设置checkbox 选中状态
  const rows = lightReceipt[`material`] || []
  rows.forEach((v, i) => {
    tableLeft.value.toggleRowSelection(v, true)
  })

  // 回显勾选信息
  data.checkedRow = rows
}

function getList() {
  const params = { dealCode: props.dealCode, type: props.dealType }
  api.lightReceiptDetailList(params).then((res) => {
    if (res.code === 200) {
      const queryData = res.data || []
      data.allData = queryData
      data.leftData = queryData

      // 从合计页跳转回来
      if (props.type === 'continueAdd') {
        initMaterial()
      }
    }
  })
}

function onSelectionChange(row) {
  const current = []
  row.forEach((v) => {
    const findObj = data.checkedRow.find((item) => item.otherMaterialsId === v.otherMaterialsId) || {}
    current.push({
      ...v,
      thisReceivNum: findObj.thisReceivNum || '',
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
  if (!data.checkedRow.length) {
    return errorMessage('请选择物料')
  }
  SetLightReceipt({
    key: 'material',
    value: data.checkedRow,
  })

  emit('next', { type: 'add' })
}

function onSearch() {
  const content = data.searchContent || ''
  const filterList = data.leftData.filter(
    (v) => v.descriptionCode.includes(content) || v.descriptionName.includes(content) || v.brand.includes(content)
  )
  data.leftData = content === '' ? data.allData : filterList
}

function onCancel() {
  data.visible = false
  ClearLightReceipt()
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
  .el-table-column--selection {
    text-align: center;
    .cell {
      &:first-child {
        padding-left: 0 !important;
      }
    }
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
  .table-box {
    box-shadow: none !important;
  }
}
</style>
