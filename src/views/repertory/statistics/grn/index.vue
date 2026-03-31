<template>
  <div v-loading="loading" class="grn-container">
    <div class="container">
      <TableBox
        :total="total"
        :page-size="search.size"
        :current-page="search.current"
        @current-change="currentChange"
        @size-change="sizeChange"
      >
        <template #header>
          <GrnSearch v-model:value="data.search" @search="onSearch" @reset="onReset" />
        </template>
        <template #default="{ maxHeight }">
          <div id="xls-table" ref="tableRef">
            <el-table
              show-summary
              row-key="uuid"
              class="hz-house-table"
              :data="tableData"
              :max-height="maxHeight"
              :summary-method="getSummaries"
            >
              <el-table-column prop="inDate" label="单据日期" min-width="90" />
              <el-table-column label="会计期间" min-width="120">
                <template #default="scope">
                  {{ scope.row.term ? scope.row.term + '期' : '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="inCode" label="单据编号" min-width="160">
                <template #default="scope">
                  <el-link type="primary" @click="onHref(scope.row, scope.$index)">
                    {{ scope.row.inCode }}
                  </el-link>
                </template>
              </el-table-column>
              <el-table-column prop="goodsCode" label="物料代码" min-width="100" />
              <el-table-column prop="goodsAbbr" label="物料名称" min-width="120" show-overflow-tooltip />
              <el-table-column prop="goodsModel" label="规格型号" min-width="80" show-overflow-tooltip />
              <el-table-column prop="supplierName" label="供应商" min-width="120" show-overflow-tooltip />
              <el-table-column prop="number" label="实收数量" min-width="80" align="right" />
              <el-table-column prop="goodsUnitName" label="单位" min-width="60" align="right" />
              <el-table-column prop="price" label="单价(元)" min-width="80" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.price) }}
                </template>
              </el-table-column>
              <el-table-column prop="amount" label="金额(元)" min-width="100" align="right">
                <template #default="scope">
                  {{ toFixedTwo(scope.row.amount) }}
                </template>
              </el-table-column>
              <el-table-column prop="houseName" label="收货仓库" min-width="100" show-overflow-tooltip />
              <el-table-column prop="createByName" label="制单人" min-width="80" />
              <el-table-column prop="checkUserName" label="审核人" min-width="80" />
              <el-table-column prop="checkStatusName" label="审核状态" min-width="80">
                <template #default="scope">
                  <el-tag size="small">{{ scope.row.checkStatusName }}</el-tag>
                </template>
              </el-table-column>
              <el-table-column prop="checkStatusName" label="作废标志" min-width="80" />
            </el-table>
          </div>
        </template>
        <template #footer>
          <div class="footer-left" style="width: 100%">
            <!--            <SingleBtn table-name="入库单序时簿" :len="20" />-->
            <!--            <AllBtn-->
            <!--              file-name="入库单序时簿"-->
            <!--              type="inputOrder"-->
            <!--              :search="search"-->
            <!--            />-->
          </div>
        </template>
      </TableBox>
    </div>
  </div>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import GrnSearch from '../../dialog/GrnSearch.vue'
import * as api from '@/api/inAndOutManagement'
import { toFixedTwo } from '../../../../utils/utils'
import { isLoading as loading } from '@/utils/http'
import { useJump } from '@/hook'

const router = useRouter()

const checkStatus = {
  1: '待审核',
  2: '已审核',
  3: '作废',
}

const data = reactive({
  isShow: true,
  search: {
    current: 1,
    size: 20,
    goodsCode: '',
    goodsAbbr: '',
    checkStatus: '',
    inCode: '',
    inDate: [],
    houseId: '',
    supplierId: '',
  },
  tableData: [],
  current: 1,
  size: 10,
  total: 0,
})
const { search, tableData, current, size, total } = toRefs(data)
onMounted(() => {
  getList()
})

function formatServiceStatus(val) {
  return checkStatus[val]
}

function getList() {
  api.getBookList(data.search).then((res) => {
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
    goodsCode: '',
    goodsAbbr: '',
    checkStatus: '',
    inCode: '',
    inDate: [],
    houseId: '',
    supplierId: '',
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

function onHref(item, index) {
  useJump().jumpMenu('repertoryInput', {
    inCode: item.inCode,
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
    height: inherit;
  }
  .footer {
    padding-right: 20px;
  }
}
.total-summary {
  padding: 5px 20px;
  display: flex;
  justify-content: flex-end;
  span {
    font-size: 14px;
  }
  strong {
    color: #3370ff;
    font-size: 14px;
    padding-right: 8px;
  }
}

.total {
  padding-right: 20px;
  height: 40px;
  line-height: 40px;
  background-color: rgb(245, 250, 255);
  color: #3370ff;
  font-size: 14px;
  text-align: right;
  > * {
    margin-left: 20px;
  }
}
@each $pos in header, footer {
  :deep() .#{$pos}-left {
    display: flex;
    height: 100%;
    .el-button {
      height: 32px;
      display: flex;
      justify-content: center;
      align-items: center;
      margin: 0 !important;
      border-radius: 0 !important;
      background-color: #fff !important;
      color: #646a73 !important;
      border: none !important;
      border-right: 1px solid #d0d6df !important;
      @if $pos == header {
        border-bottom: 1px solid #d0d6df !important;
      } @else {
        height: 100%;
      }
      &:hover {
        color: #3370ff !important;
      }
    }
  }
}
</style>
