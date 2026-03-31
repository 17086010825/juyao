<!--
 * @Description: 入库收款单
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-11-07 13:55:40
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-17 18:25:21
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
        <QueryItem label="入库编号">
          <el-input
            v-model.trim="search.inCode"
            placeholder="请输入入库编号"
            clearable
          />
        </QueryItem>
        <QueryItem label="付款状态">
          <el-select
            v-model="search.payStatus"
            placeholder="请选择付款状态"
            style="width: 100%"
            clearable
          >
            <el-option
              v-for="item in enumMap['PaymentStatusEnum']"
              :label="item.label"
              :value="item.code"
              :key="item.code"
            />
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
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #default="{ maxHeight }">
        <div id="table-id" ref="tableRef">
          <el-table
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
          >
            <el-table-column
              fixed
              prop="inCode"
              label="入库编号"
              min-width="100"
            />
            <el-table-column label="会计期间" min-width="120">
              <template #default="scope">
                {{ scope.row.term ? scope.row.term + '期' : '-' }}
              </template>
            </el-table-column>
            <el-table-column
              fixed
              prop="inDate"
              label="入库日期"
              min-width="80"
            />
            <el-table-column
              fixed
              prop="checkDate"
              label="审核日期"
              min-width="80"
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
            <el-table-column
              prop="supplierName"
              label="供应商"
              min-width="100"
              show-overflow-tooltip
            />
            <el-table-column
              prop="inModeName"
              label="采购方式"
              min-width="80"
            />
            <el-table-column
              prop="bankInfo"
              label="银行卡信息"
              min-width="140"
              show-overflow-tooltip
            />
            <el-table-column prop="payDate" label="付款日期" min-width="140" />
            <el-table-column label="付款状态" min-width="100" fixed="right">
              <template #default="{ row }">
                <dot-status
                  :options="{ 1: 'wait', 2: 'complete', 3: 'wait' }"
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
              width="160px"
            >
              <template #default="{ row }">
                <div class="gap-10px flex">
                  <el-link
                    v-auth="[row.butPcPerm, PERM.pay]"
                    type="primary"
                    @click="onPay(row)"
                     >付款</el-link
                  >
                  <el-link
                    v-auth="[row.butPcPerm, PERM.chargeAgainstLoan]"
                    type="primary"
                    @click="chargeAgainstLoan(row)"
                    >冲借款</el-link
                  >
                  <el-link
                    v-auth="[row.butPcPerm, PERM.finalCheck]"
                    type="primary"
                    @click="onCheck(row)"
                    >审核</el-link
                  >
                </div>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>

    <!-- 选择银行卡 入库付款: 'input-pay' 出库收款: 'out-collect'-->
    <CheckBankDialog
      v-if="checkBankDialog"
      :type="dialogType"
      :data="dialogData"
      @determine=";(checkBankDialog = false), getList()"
      @cancel="checkBankDialog = false"
    />
    <!--   冲借款 -->
    <ChargeAgainstLoanDialog
      v-if="chargeAgainstLoanVisible"
      @submit="onChargeAgainstLoan"
      @close="chargeAgainstLoanVisible = false"
    />
  </div>
</template>

<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import { ElMessageBox } from 'element-plus'
import ChargeAgainstLoanDialog from '../../dialog/ChargeAgainstLoanDialog.vue'
import { isLoading as loading } from '../../../../utils/http'
import CheckBankDialog from '../../dialog/CheckBankDialog.vue'
import * as api from '@/api/inAndOutManagement'
import { generateDuration } from '@/views/repertory/hooks'
import {
  approveInStore,
  finalApproveInStore,
  loanReversal,
} from '@/api/inAndOutManagement'
import { successMessage } from '@/utils/message'
import useEnum from '@/hook/useEnum'
const { enumMap, initEnum } = useEnum()
const data = reactive({
  search: {
    size: 20,
    current: 1,
    inCode: '',
    payStatus: '',
  },
  accountingOptions: generateDuration(),
  total: 0,
  tableData: [],
  checkBankDialog: false,
  dialogType: '',
  dialogData: {},
  checkStatusDict: {
    1: '待付款',
    2: '已付款',
    3: '部分收款',
  },
})

const chargeAgainstLoanVisible = ref(false)
const chargeAgainstLoanData = ref({})
provide('data', chargeAgainstLoanData)
const chargeAgainstLoan = (row) => {
  chargeAgainstLoanVisible.value = true
  chargeAgainstLoanData.value = row
}
const onChargeAgainstLoan = async (data) => {
  try {
    await loanReversal(data)
    chargeAgainstLoanVisible.value = false
    successMessage('操作成功')
    getList()
  } catch {}
}
const onCheck = async (row) => {
  try {
    await ElMessageBox.confirm('是否审核', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
    })
    await finalApproveInStore(row)
    successMessage('审核成功')
    getList()
  } catch {}
}
const {
  search,
  accountingOptions,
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
      data.search.year = Number(val[0])
      data.search.duration = Number(val[1])
    }
  },
)

onMounted(() => {
  getList()
  initEnum()
})

async function getList() {
  const res = await api.getInStorePaymentList(data.search)
  data.tableData = res.data || []
  data.total = res.total
}

async function onPay(row = {}) {
  data.dialogData = row
  data.dialogType = 'input-pay'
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
    inCode: '',
    payStatus: '',
  }
}

function sizeChange(page) {
  data.search.size = page
  getList()
}

function currentChange(page) {
  data.search.current = page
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
