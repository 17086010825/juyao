<!--
 * @Description: 盘点（方案列表）
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-28 08:01:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-12-03 10:07:05
-->
<template>
  <div v-loading="loading" class="scheme-container">
    <TableBox
      class="footer-page"
      :total="total"
      :page-size="search.size"
      :current-page="search.current"
      @current-change="(e) => ((search.current = e), getList())"
      @size-change="(e) => ((search.size = e), getList())"
    >
      <template #header>
        <div class="hz-flex-row-between header-card">
          <div>
            <!-- makeStatus 1:未启动, 2:已启动, 3:待编制 4:已编制, 5:已完成 -->
            <el-button :loading="loading" type="primary" @click="onAccount">存货出货核算</el-button>
            <el-button type="primary" @click="onClosing">结 账</el-button>
            <el-button type="primary" icon="el-icon-plus" @click="dialogVisible = true">新 建</el-button>
            <el-button tpe="default" :disabled="!checkedRow" @click="onVerify">盘 点</el-button>
            <el-button tpe="default" :disabled="!checkedRow" @click="onEnd">结束盘点</el-button>
            <el-button class="ml14" type="danger" :disabled="!checkedRow" @click="onDelete">删 除</el-button>
          </div>
        </div>
      </template>
      <template #default="{ maxHeight }">
        <div ref="wrapRef">
          <el-table
            ref="tableRef"
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
            highlight-current-row
            @row-click="onRowClick"
          >
            <el-table-column width="100" type="index" label="序号" align="center">
              <template #default="scope">
                <i v-if="checkedRow && checkedRow.id === scope.row.id" class="el-icon-check" />
                <span v-else>{{ scope.$index + 1 }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="schemeName" label="方案名称" min-width="150">
              <template #default="scope">
                <!-- 已开启盘点 -->
                <template v-if="scope.row.makeStatus !== 1">
                  <el-link type="primary" @click="handleHref(scope.row)">{{ scope.row.schemeName }}</el-link>
                </template>
                <template v-else> {{ scope.row.schemeName }}</template>
              </template>
            </el-table-column>
            <el-table-column prop="storehouseName" label="仓库名称" min-width="150" />
            <el-table-column prop="endDate" label="截止日期" min-width="150" />
            <el-table-column prop="createByName" label="制单人" min-width="150" />
            <el-table-column label="盘点状态" min-width="150">
              <template #default="scope">
                <DotStatus
                  :options="{
                    1: 'fail',
                    2: 'wait',
                    3: 'wait',
                    4: 'complete',
                    5: 'complete',
                  }"
                  :status="scope.row.makeStatus"
                >
                  {{ scope.row.makeStatusName }}
                </DotStatus>
              </template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" />
          </el-table>
        </div>
      </template>
    </TableBox>

    <!-- 新增盘点方案 -->
    <AddSchemeDialog
      v-if="dialogVisible"
      @determine=";(dialogVisible = false), getList()"
      @onCancel="dialogVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ElMessageBox } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'
import AddSchemeDialog from '../dialog/AddSchemeDialog.vue'
import * as api from '@/api/inAndOutManagement'
import { useJump } from '@/hook'
const tableRef = ref()

const data = reactive({
  dialogVisible: false,
  accountLoading: false,
  search: {
    current: 1,
    size: 10,
  },
  tableData: [],
  total: 0,
  checkedRow: null,
})
const { dialogVisible, accountLoading, search, tableData, total, checkedRow } = toRefs(data)

getList()
function getList() {
  api.getListScheme(data.search).then((res) => {
    data.total = res.total
    data.tableData = res.data
  })
}

function onVerify() {
  ElMessageBox.confirm('是否开启盘点?', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  }).then(() => {
    api.makeSchemeEnable(data.checkedRow.id, data.checkedRow.version).then((res) => {
      showSuccess()
      handleHref(data.checkedRow)
    })
  })
}

// 结账
function onClosing() {
  ElMessageBox.confirm('确定要结账吗?', {
    cancelButtonText: '点错了',
    confirmButtonText: '我要结账',
    type: 'warning',
  }).then(async () => {
    const res = await api.settleAccounts()
    successMessage('结账成功!')
  })
}

async function onDelete() {
  ElMessageBox.confirm('您确认要删除方案吗?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  }).then(() => {
    api.deleteScheme(data.checkedRow.id, data.checkedRow.version).then((res) => {
      showSuccess()
      getList()
    })
  })
}

function onEnd() {
  ElMessageBox.confirm('该方案是否结束盘点?', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  }).then(() => {
    api.makeSchemeEnd({ schemeId: data.checkedRow.id }).then((res) => {
      showSuccess()
      getList()
    })
  })
}

function onRowClick(row) {
  if (data.checkedRow && data.checkedRow.id === row.id) {
    data.checkedRow = null
    tableRef.value.setCurrentRow(null)
    return
  }
  data.checkedRow = row
}

function handleHref(row) {
  nextTick(() => {
    useJump().jumpQuery('repertoryGoodsList', {
      schemeId: BigInt(row.id),
      t: Date.now(),
    })
  })
}

function showSuccess() {
  successMessage('操作成功！')
}

async function onAccount() {
  await api.doAccounts()
  successMessage('核算成功!')
  getList()
}
</script>

<style lang="scss" scoped>
.scheme-container {
  .header-card {
    padding: 10px;
    background: #ffffff;
    margin-bottom: 8px;
  }
}
:deep(.hz-house-table) {
  .el-table__footer-wrapper {
    margin-top: 0;
    tbody td {
      background: rgba(51, 112, 255, 0.08);
      border-top: 1px solid #5c8dff;
      border-bottom: 1px solid #5c8dff;
      font-weight: 600;
      z-index: 1;
      .cell {
        color: #3370ff;
      }
    }
  }
  .el-table__body tr:hover > td {
    background-color: #d7deef;
  }
}
:deep(.table-box) {
  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }
}
:deep(.current-row) {
  background: rgba(51, 112, 255, 0.08);
  border: 1px solid #baccf5;
}
.el-icon-check {
  display: inline-block;
  height: 14px;
  width: 14px;
  color: #fff;
  background: #67c23a;
  position: relative;
  &::before {
    content: '';
    display: block;
    width: 1px;
    height: 40%;
    background-color: #fff;
    position: absolute;
    left: 25%;
    top: 40%;
    transform: rotate(-45deg);
  }
  &::after {
    content: '';
    display: block;
    width: 1px;
    height: 60%;
    background-color: #fff;
    position: absolute;
    left: 60%;
    top: 25%;
    transform: rotate(45deg);
  }
}
</style>
