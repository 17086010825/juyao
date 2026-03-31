<template>
  <div v-loading="loading" class="delivery-container">
    <!--    <AllBtn-->
    <!--      :file-name="'出库单'"-->
    <!--      :search="search"-->
    <!--      :type="'inventoryOutExport'"-->
    <!--    />-->
    <div class="container">
      <TableBox
        :total="total"
        :page-size="search.size"
        :current-page="search.current"
        @current-change="currentChange"
        @size-change="sizeChange"
      >
        <template #header>
          <DeliverySearch v-model:value="search" @search="onSearch" @reset="onReset" />
        </template>
        <template #default="{ maxHeight }">
          <div ref="tableRef">
            <el-table
              show-summary
              row-key="uuid"
              class="hz-house-table"
              :data="tableData"
              :max-height="maxHeight"
              :summary-method="getSummaries"
            >
              <el-table-column prop="outDate" label="出库日期" min-width="80" />
              <el-table-column label="会计期间" min-width="120">
                <template #default="scope">
                  {{ scope.row.term ? scope.row.term + '期' : '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="outCode" label="单据编号" min-width="130">
                <template #default="scope">
                  <el-link type="primary" @click="onHref(scope.row, scope.$index)">
                    {{ scope.row.outCode }}
                  </el-link>
                </template>
              </el-table-column>
              <el-table-column prop="goodsCode" label="物料代码" min-width="100" />
              <el-table-column prop="outType" label="出库类型" min-width="100" />
              <el-table-column prop="goodsAbbr" label="物料名称" min-width="120" show-overflow-tooltip />
              <el-table-column prop="houseName" label="出料仓库" min-width="100" show-overflow-tooltip />
              <el-table-column prop="goodsUnitName" label="单位" min-width="60" />
              <el-table-column prop="number" label="出库数量" min-width="80" align="right" />
              <el-table-column prop="price" label="单价" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.price) }}
                </template>
              </el-table-column>
              <el-table-column prop="amount" label="金额(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.amount) }}
                </template>
              </el-table-column>
              <el-table-column prop="outDeptName" label="领料部门" min-width="120" show-overflow-tooltip />
              <el-table-column prop="createByName" label="制单人" min-width="80" />
              <el-table-column prop="checkUserName" label="审核人" min-width="80" />
              <el-table-column prop="checkStatus" label="审核状态" min-width="80">
                <template #default="scope">
                  <el-tag v-if="scope.row.checkStatus !== ''" size="small"> {{ checkStatusName }}</el-tag>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </template>
      </TableBox>
    </div>
  </div>
</template>
<script setup lang="ts">
import { toFixedTwo } from '@/utils/utils'
import * as dict from '../../hooks/dict'
import DeliverySearch from '../../dialog/DeliverySearch.vue'
import * as api from '@/api/inAndOutManagement'
import { isLoading as loading } from '@/utils/http'
import { useRouter } from 'vue-router'
import { useJump } from '@/hook'
const router = useRouter()
const data = reactive({
  search: {
    current: 1,
    size: 20,
    outCode: '',
    goodsCode: '',
    goodsAbbr: '',
    createBy: '',
    outDeptId: '',
    checkUserId: '',
    outDate: [],
    checkStatus: '',
    term: '',
    year: '',
    duration: '',
  },
  tableData: [],
  total: 0,
})

const { search, tableData, total } = toRefs(data)

onMounted(() => {
  getList()
})

function formatServiceStatus(val) {
  return dict.checkStatus[val]
}

function getList() {
  api.outStoreDelivery(data.search).then((res) => {
    data.tableData = res.data || []
    data.total = res.total
  })
}

function getSummaries(param) {
  const { columns, data: data1 } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '总价'
      return
    }

    const values = data1.map((item) => Number(item[column.property]))
    if (column.property === 'number' || column.property === 'amount' || column.property === 'price') {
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
    outCode: '',
    goodsCode: '',
    goodsAbbr: '',
    createBy: '',
    outDeptId: '',
    checkUserId: '',
    outDate: [],
    checkStatus: '',
    term: '',
    year: '',
    duration: '',
  }
}

function currentChange(val) {
  data.search.current = val
  getList()
}
function sizeChange(val) {
  data.search.size = val
  getList()
}
function onHref(item, index) {
  useJump().jumpMenu('repertoryOut', {
    outCode: item.outCode,
    t: Date.now(),
  })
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
