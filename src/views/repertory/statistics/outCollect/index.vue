<!--
 * @Description: 出库单收款
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-11-07 15:43:37
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 09:22:57
-->
<template>
  <div v-loading="loading" class="container">
    <QueryBox
      class="search-form"
      :has-more="false"
      @search="onSearch"
      @reset="onReset"
    >
      <template #show>
        <QueryItem label="出库编号">
          <el-input
            v-model.trim="search.outCode"
            placeholder="请输入出库编号"
            clearable
          />
        </QueryItem>
        <QueryItem label="收款状态">
          <el-select
            v-model="search.payStatus"
            placeholder="请选择收款状态"
            style="width: 100%"
            clearable
          >
            <el-option label="全部" value="" />
            <el-option label="未收款" :value="3" />
            <el-option label="已收款" :value="4" />
          </el-select>
        </QueryItem>
        <QueryItem label="会计期间">
          <el-cascader
            v-model="search.durationBegin"
            style="width: 100%"
            :options="accountingOptions"
            :props="{ expandTrigger: 'hover' }"
          />
        </QueryItem>
      </template>
    </QueryBox>
    <TableBox
      :total="total"
      :page-size="search.size"
      :current-page="search.current"
      @size-change="sizeChange"
      @current-hange="currentChange"
    >
      <div id="table-id" ref="tableRef">
        <el-table class="hz-house-table" :data="tableData" :max-height="500">
          <el-table-column
            fixed
            prop="outCode"
            label="出库编号"
            min-width="120"
          />
          <el-table-column label="会计期间" min-width="120">
            <template #default="scope">
              {{ scope.row.term ? scope.row.term + '期' : '-' }}
            </template>
          </el-table-column>
          <el-table-column
            fixed
            prop="outDate"
            label="出库日期"
            min-width="100"
          />
          <el-table-column
            fixed
            prop="outTypeName"
            label="出库类型"
            min-width="80"
          />
          <el-table-column
            fixed
            prop="outDeptName"
            label="领用部门"
            min-width="140"
            show-overflow-tooltip
          />
          <el-table-column
            fixed
            prop="checkDate"
            label="审核日期"
            min-width="100"
          />
          <el-table-column
            prop="checkUserName"
            label="审核人"
            min-width="80"
            show-overflow-tooltip
          />
          <el-table-column
            prop="createBy"
            label="制单人"
            min-width="80"
            show-overflow-tooltip
          />
          <el-table-column prop="payUserName" label="收款人" min-width="110" />
          <el-table-column
            prop="bankInfo"
            label="银行卡信息"
            min-width="160"
            show-overflow-tooltip
          />
          <el-table-column prop="payDate" label="收款日期" min-width="140" />
          <el-table-column label="收款状态" min-width="80" fixed="right">
            <template #default="{ row }">
              <dot-status
                :options="{ 3: 'fail', 4: 'complete' }"
                :status="row.payStatus"
              >
                {{ checkStatusDict[row.payStatus] || '-' }}
              </dot-status>
            </template>
          </el-table-column>
          <el-table-column
            align="center"
            label="操作"
            fixed="right"
            min-width="80"
          >
            <template #default="{ row }">
              <div class="hz-flex-row-around">
                <el-link
                  v-auth="[row.butPcPerm, PERM.receive]"
                  type="primary"
                  @click="onCollect(row)"
                  >收款
                </el-link>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </TableBox>

    <!-- 选择银行卡 入库付款: 'input-pay' 出库收款: 'out-collect' -->
    <CheckBankDialog
      v-if="checkBankDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(checkBankDialog = false), getList()"
      @cancel="checkBankDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import { onMounted, reactive, watch } from 'vue'
import CheckBankDialog from '../../dialog/CheckBankDialog.vue'
import * as api from '@/api/inAndOutManagement'
import { generateDuration } from '@/views/repertory/hooks'
import { isLoading as loading } from '@/utils/http'
import { PERM } from '@/directives/permission/Perm'

const data = reactive<any>({
  accountingOptions: generateDuration(),
  search: {
    size: 20,
    current: 1,
    outCode: '',
    payStatus: '',
  },
  total: 0,
  tableData: [],
  checkBankDialog: false,
  dialogType: '',
  dialogData: {},
  checkStatusDict: {
    3: '未收款',
    4: '已收款',
  },
})

const {
  accountingOptions,
  search,
  total,
  tableData,
  checkBankDialog,
  dialogType,
  dialogData,
  checkStatusDict,
} = toRefs(data)

watch(
  () => data.search.durationBegin,
  (val = []) => {
    if (val.length > 0) {
      const duration = val[1] < 10 ? `0${val[1]}` : val[1]
      data.search.term = `${val[0]}-${duration}`
      // TODO:@dongyu 这块改下（不要使用at方法）
      // data.search.year = Number(val.at(0))
      // data.search.duration = Number(val.at(1))
    }
  },
)

onMounted(() => {
  getList()
})

async function getList() {
  const res = await api.getPayListOut(data.search)
  data.tableData = res.data
  data.total = res.total
}

async function onCollect(row = {}) {
  data.dialogData = row
  data.dialogType = 'out-collect'
  data.checkBankDialog = true
}

function onSearch() {
  data.search.current = 1
  getList()
}

function onReset() {
  data.search = {
    size: 20,
    current: 1,
    outCode: '',
    payStatus: '',
  }
}

function currentChange(data) {
  data.search.current = data
  getList()
}

function sizeChange(data) {
  data.search.size = data
  getList()
}
</script>

<style lang="scss" scoped>
:deep() .hz-house-table {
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

:deep() .table-box {
  .header {
    padding: 6px 10px;
  }

  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }
}
</style>
