<!--物料收发明细表-->

<template>
  <div v-loading="loading" class="delivery-container">
    <TableBox
      :total="total"
      :size="search.size"
      :page="search.current"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <GoodsDetailSearch v-model="search" @search="onSearch" @reset="onReset" />
      </template>
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table
            show-summary
            row-key="uuid"
            :data="tableData"
            :max-height="maxHeight"
            :summary-method="getSummaries"
          >
            <el-table-column label="会计期间" min-width="120">
              <template #default="scope">
                {{ scope.row.term ? scope.row.term + '期' : '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="inCode" label="入库编码" min-width="120" />
            <el-table-column prop="goodsCode" label="物料代码" min-width="100" />
            <el-table-column prop="goodsName" label="物料名称" min-width="100" show-overflow-tooltip />
            <el-table-column prop="goodsModelName" label="规格型号" min-width="100" show-overflow-tooltip />
            <el-table-column label="期初结存" align="center">
              <el-table-column prop="periodNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="periodPrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.periodPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="periodAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.periodAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本期结存" align="center">
              <el-table-column prop="balanceNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="balancePrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.balancePrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="balanceAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.balanceAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本期发出" align="center">
              <el-table-column prop="outNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="outPrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="outAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outAmount) }}
                </template>
              </el-table-column>
            </el-table-column>

            <el-table-column label="本期收入" align="center">
              <el-table-column prop="inNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="inPrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="inAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本年发出" align="center">
              <el-table-column prop="outYearNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="outYearPrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outYearPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="outYearAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outYearAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本年收入" align="center">
              <el-table-column prop="inYearNumber" label="数量" min-width="80" align="right" />
              <el-table-column prop="inYearPrice" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inYearPrice) }}
                </template>
              </el-table-column>
              <el-table-column prop="inYearAmount" label="金额(元)" min-width="90" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inYearAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script setup lang="ts">
import moment from 'moment'
import GoodsDetailSearch from '../../components/GoodsDetailSearch.vue'
import * as api from '@/api/inAndOutManagement'
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'

const data = reactive({
  search: {
    current: 1,
    size: 20,
    term: moment().format('YYYY-MM'),
    year: Number(moment().format('YYYY')),
  },
  tableData: [],
  total: 0,
})

const { search, tableData, total } = toRefs(data)

onMounted(() => {
  getList()
})

async function getList() {
  const res = await api.getStockDetailList(data.search)
  const { collection = [], total = 0 } = res.data
  data.tableData = collection
  data.total = total
}

function getSummaries(param) {
  const { columns, data: data1 } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '总计'
      return
    }
    const filtes = [
      'periodNumber',
      'periodPrice',
      'periodAmount',
      'balanceNumber',
      'balancePrice',
      'balanceAmount',
      'outNumber',
      'outPrice',
      'outAmount',
      'inNumber',
      'inPrice',
      'inAmount',
      'outYearNumber',
      'outYearPrice',
      'outYearAmount',
      'inYearNumber',
      'inYearPrice',
      'inYearAmount',
    ]
    const values = data1.map((item) => Number(item[column.property]))
    if (filtes.includes(column.property)) {
      sums[index] = values.reduce((prev, curr) => {
        const value = Number(curr)
        if (!Number.isNaN(value)) {
          return Number(Number(prev || 0) + Number(curr || 0)).toFixed(2)
        } else {
          return prev
        }
      }, 0)
      sums[index] += ''
    } else {
      sums[index] = '-'
    }
  })
  return sums
}

function onSearch() {
  getList()
}

function onReset() {
  data.search = {
    current: 1,
    size: 20,
    term: moment().format('YYYY-MM'),
    year: Number(moment().format('YYYY')),
  }
}

function sizeChange(val) {
  data.search.size = val
  getList()
}

function currentChange(val) {
  data.search.current = val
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
  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }
}
</style>
