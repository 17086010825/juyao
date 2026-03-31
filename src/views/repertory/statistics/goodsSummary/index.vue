<!--物料收发汇总表-->
<template>
  <div v-loading="loading" class="delivery-container">
    <TableBox
      :total="detailTotal"
      :size="detailSearch.size"
      :current="detailSearch.current"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          class="search-form"
          :has-more="false"
          :empty="true"
          @search="getList"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="期间">
              <el-select class="w-full" v-model="data.detailSearch.duration">
                <el-option
                  v-for="item in data.durationList.details"
                  :key="item.duration"
                  :label="item.startDate + '-' + item.endDate"
                  :value="item.duration"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="物料代码">
              <el-input
                v-model="data.durationSearch.goodsCode"
                placeholder="请输入物料代码"
              />
            </QueryItem>
            <QueryItem label="仓库编码">
              <HouseSelect
                v-model="data.durationSearch.houseCode"
                style="width: 100%"
              />
            </QueryItem>
          </template>
        </QueryBox>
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
            <el-table-column
              prop="goodsCode"
              label="物料代码"
              min-width="100"
            />
            <el-table-column
              prop="goodsName"
              label="物料代码"
              min-width="100"
            />
            <el-table-column
              prop="goodsModelName"
              label="规格型号"
              min-width="100"
              show-overflow-tooltip
            />
            <el-table-column label="期初结存" align="center">
              <el-table-column
                prop="periodNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="periodPrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.periodPrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="periodAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.periodAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本期结存" align="center">
              <el-table-column
                prop="balanceNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="balancePrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.balancePrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="balanceAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.balanceAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本期发出" align="center">
              <el-table-column
                prop="outNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="outPrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outPrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="outAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本期收入" align="center">
              <el-table-column
                prop="inNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="inPrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inPrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="inAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本年发出" align="center">
              <el-table-column
                prop="outYearNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="outYearPrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outYearPrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="outYearAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outYearAmount) }}
                </template>
              </el-table-column>
            </el-table-column>
            <el-table-column label="本年收入" align="center">
              <el-table-column
                prop="inYearNumber"
                label="数量"
                min-width="80"
                align="right"
              />
              <el-table-column
                prop="inYearPrice"
                label="单价(元)"
                min-width="80"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.inYearPrice) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="inYearAmount"
                label="金额(元)"
                min-width="90"
                align="right"
              >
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
import * as api from '@/api/inAndOutManagement'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import HouseSelect from '../../components/HouseSelect.vue'
const data = reactive({
  durationSearch: {
    current: 1,
    size: 1,
    startDuration: '',
    endDuration: '',
    startYear: '',
    endYear: '',
    goodsCode: '',
    houseCode: '',
  },
  detailSearch: {
    current: 1,
    size: 20,
    year: '',
    duration: '',
  },
  durationList: [],
  durationTotal: 0,
  tableData: [],
  detailTotal: 0,
})

const {
  durationSearch,
  detailSearch,
  durationList,
  durationTotal,
  tableData,
  detailTotal,
} = toRefs(data)

onMounted(() => {
  getDuration()
})

function getDuration() {
  api.getStockDuration(data.durationSearch).then((res) => {
    data.durationList = res.data
    data.durationTotal = res.total

    if (res.data.details.length > 0) {
      const { duration = '', year = '' } = res.data || {}
      data.detailSearch = { current: 1, size: 10, duration, year }
      getList()
    } else {
      data.tableData = []
    }
  })
}

function getList() {
  api.getStockSummaryDetail(data.detailSearch).then((res) => {
    data.tableData = res.data
    data.detailTotal = res.total
  })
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

function onReset() {
  data.durationSearch = {
    current: 1,
    size: 1,
    startDuration: '',
    endDuration: '',
    startYear: '',
    endYear: '',
    goodsCode: '',
    houseCode: '',
  }
}

function sizeChange(val) {
  data.detailSearch.size = val
  getList()
}
function currentChange(val) {
  data.detailSearch.current = val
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
