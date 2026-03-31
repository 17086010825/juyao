<!--
 * @Description:调拨单-选择调入方
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-02-10 08:42:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-10 10:12:36
-->
<template>
  <el-dialog title="新增" :model-value="visible" :before-close="onCancel" top="10vh" width="1260px">
    <header>
      <div class="header-search">
        <span>搜索：</span>
        <el-input v-model="searchContent" class="search-input" placeholder="合同编号/地址/监理姓名" clearable />
        <el-button type="primary" class="search-btn" @click="onSearch">查询</el-button>
      </div>
    </header>

    <section class="content">
      <div id="table-left">
        <el-table
          ref="tableLeft"
          class="hz-house-table"
          row-key="inDealId"
          :data="tableData"
          :max-height="440"
          @row-click="onRowClick"
        >
          <el-table-column width="100" type="index" label="序号" align="center">
            <template #default="scope">
              <i v-if="checkedRow && checkedRow.inDealId === scope.row.inDealId" class="el-icon-check" />
              <span v-else>{{ scope.$index + 1 }}</span>
            </template>
          </el-table-column>
          <el-table-column prop="inDealType" label="类型" min-width="120">
            <template #default="{ row }">{{ row.inDealType === 1 ? '限时' : '闪卖' }}</template>
          </el-table-column>
          <el-table-column prop="inDealCode" label="合同编号" min-width="100" />
          <el-table-column prop="inAddress" label="工程地址" min-width="100" />
          <el-table-column prop="determineName" label="工程监理" min-width="80" />
        </el-table>
      </div>
    </section>
    <template #footer>
      <footer class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </footer>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
  SetTransferMaterialInfo,
} = useMaterialStore()

const props = defineProps({
  list: {
    type: Array,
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

const emit = defineEmits(['cancel'])

const tableLeft = ref()

const data = reactive({
  visible: true,
  searchContent: '', // 模糊匹配
  tableData: [],
  checkedRow: {},
})
const { visible, searchContent, tableData, checkedRow } = toRefs(data)
function onCreated() {
  data.tableData = props.list
}
onCreated()

function onSubmit() {
  SetTransferMaterialInfo(data.checkedRow)
  onCancel()
}

function onRowClick(row, column, event) {
  if (data.checkedRow && data.checkedRow.inDealId === row.inDealId) {
    data.checkedRow = null
    tableLeft.value.setCurrentRow(null)
  } else {
    data.checkedRow = row
  }
}

function onSearch() {
  const content = data.searchContent || ''
  const filterList = props.list.filter(
    (v) => v.inDealCode.includes(content) || v.inAddress.includes(content) || v.determineName.includes(content)
  )
  data.tableData = content === '' ? props.list : filterList
}

function onCancel() {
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
}

.el-icon-check {
  color: #fff;
  background: #67c23a;
}

:deep() {
  .el-dialog__header {
    padding: 16px 32px !important;
  }
  .el-dialog__body {
    padding-bottom: 14px !important;
  }
  .hz-house-table td {
    padding: 8px 0;
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end !important;
  }
}
</style>
