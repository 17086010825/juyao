<!--
 * @Description: 部门出库单汇总
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-11-08 08:30:42
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-27 09:01:32
-->
<template>
  <div v-loading="loading" class="dept-container">
    <div class="container">
      <TableBox
        :total="total"
        :size="search.size"
        :current="search.current"
        @current-change="currentChange"
        @size-change="sizeChange"
      >
        <template #header>
          <QueryBox
            class="search-form"
            :has-more="false"
            @search="onSearch"
            @reset="onReset"
          >
            <template #show>
              <QueryItem label="当前期间">
                <div class="hz-flex-row-start">
                  <el-cascader
                    v-model="searchForm.durationBegin"
                    :options="accountingOptions"
                    :props="{ expandTrigger: 'hover' }"
                  />
                </div>
              </QueryItem>
              <QueryItem label="部门名称">
                <DeptSearch
                  v-model="data.search.deptIdList"
                  @update:modelValue="(d) => (data.search.deptIdList = d)"
                />
              </QueryItem>
              <QueryItem label="出库编码">
                <el-input v-model="search.outCode" placeholder="出库编码" />
              </QueryItem>
              <QueryItem label="出库日期" width-percent="60%">
                <el-date-picker
                  v-model="search.startDate"
                  type="date"
                  class="max-w-150px mr-10px"
                  clearable
                  value-format="yyyy-MM-dd"
                  placeholder="开始日期"
                />
                <i class="el-icon-minus date-separator" />
                <el-date-picker
                  v-model="search.endDate"
                  class="max-w-150px"
                  type="date"
                  clearable
                  value-format="yyyy-MM-dd"
                  placeholder="结束日期"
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
              <el-table-column
                prop="deptName"
                label="部门名称"
                min-width="160"
              />
              <el-table-column
                prop="outCode"
                label="出库编码"
                min-width="120"
              />
              <el-table-column
                prop="outAmount"
                label="出库金额"
                min-width="100"
                align="right"
              >
                <template #default="scope">
                  {{ toFixedTwo(scope.row.outAmount) }}
                </template>
              </el-table-column>
              <el-table-column
                prop="duration"
                label="当前期间"
                min-width="100"
                align="center"
              />
              <el-table-column
                prop="outDate"
                label="出库日期"
                min-width="100"
              />
            </el-table>
          </div>
        </template>
      </TableBox>
    </div>
  </div>
</template>

<script lang="ts" setup>
import moment from 'moment'
import { generateDuration } from '@/views/repertory/hooks'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import * as api from '@/api/inAndOutManagement'
const duration = moment().format('YYYY-MM')
const year = Number(moment().format('YYYY'))
const data = reactive({
  clearFlag: false,
  search: {
    current: 1,
    size: 20,
    duration: +duration.split('-')[1],
    year,
    deptId: '',
    deptIdList: [],
    parDeptId: '',
    outCode: '',
    startDate: '',
    endDate: '',
  },
  searchForm: {
    durationBegin: [year, +duration.split('-')[1]],
  },
  tableData: [],
  total: 0,
  accountingOptions: generateDuration(),
})

const { clearFlag, search, searchForm, tableData, total, accountingOptions } =
  toRefs(data)

watch(
  () => data.searchForm.durationBegin,
  (val = []) => {
    if (val.length > 0) {
      data.search.duration = val[1]
      data.search.year = Number(val[0])
    }
  },
)

watch(
  () => data,
  () => {
    const val = data.search.deptIdList
    if (val && val.length === 1) {
      data.search.parDeptId = val[0]
      data.search.deptId = ''
    }
    if (val && val.length >= 2) {
      data.search.parDeptId = val[val.length - 2]
      data.search.deptId = val[val.length - 1]
    }
  },
  {
    deep: true,
  },
)

getList()

async function getList() {
  const res = await api.inventoryDeptSummary(data.search)
  data.total = res.total
  converTableData(res.data)
}

function converTableData(data1) {
  const list = []
  data1.forEach((item, index) => {
    item.duration = `${item.year}-${item.duration}`
    item.children.forEach((c, i) => {
      delete c.children
      const duration = c.duration < 10 ? `0${c.duration}` : c.duration
      c.uuid = `child-${index}-${i}`
      c.duration = `${c.year}-${duration}`
    })
    // 子树增加小计
    item.children.push({
      deptName: '小计',
      outCode: '-',
      outDate: '-',
      outAmount: item.outAmount,
      duration: `-`,
      uuid: `child-${index + 1}`,
    })
    list.push({ ...item, uuid: `uuid-${index}` })
  })
  data.tableData = list
}

function getSummaries(param) {
  const { columns, data: data1 } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    const values = data1.map((item) => Number(item[column.property]))
    if (column.property === 'outAmount') {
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
  data.search.current = 1
  getList()
}

function onReset() {
  data.clearFlag = true
  data.search = {
    current: 1,
    size: 20,
    duration: +duration.split('-')[1],
    year,
    deptId: '',
    parDeptId: '',
    outCode: '',
    startDate: '',
    endDate: '',
    deptIdList: [],
  }
  data.searchForm = {
    durationBegin: [year, +duration.split('-')[1]],
  }
  nextTick(() => {
    data.clearFlag = false
  })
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
