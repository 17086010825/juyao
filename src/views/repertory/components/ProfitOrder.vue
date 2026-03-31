<!--
 * @Description: 盘盈&&盘亏单
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-30 15:17:51
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 10:22:25
-->
<template>
  <div v-loading="loading" class="profit-list">
    <!-- 按钮 -->
    <div class="hz-flex-row-start header-card">
      <el-button
        type="primary"
        :disabled="[2, 3].includes(baseData.checkStatus)"
        @click="onVerify"
        >审 核
      </el-button>
      <el-button
        type="danger"
        :disabled="
          [1, 3].includes(baseData.checkStatus) || baseData.flagCheck === 1
        "
        @click="onAdverse"
        >反审核
      </el-button>
      <el-button tpe="default" :disabled="!prevPageEnable" @click="onPrev"
        >上一单
      </el-button>
      <el-button type="default" :disabled="!nextPageEnable" @click="onNext"
        >下一单
      </el-button>
    </div>

    <TableBox
      header-class="hz-flex-row-between"
      :total="detailTotal"
      :size="detailSearch.size"
      :current="detailSearch.current"
      :toolbar="false"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <div class="header">
          <div class="header-item">
            单据编号：{{ baseData.makeCode || '-' }}
          </div>
          <div class="header-item">
            盘点日期：{{ baseData.makeDate || '-' }}
          </div>
          <div class="header-item">盘点方案：{{ baseData.scheme || '-' }}</div>
        </div>
        <div class="border" />
      </template>
      <template #default="{ maxHeight }">
        <div ref="tableRef">
          <el-table
            show-summary
            :data="tableData"
            :max-height="maxHeight"
            :summary-method="getSummaries"
          >
            <el-table-column
              prop="goodsCode"
              label="物料代码"
              min-width="100"
            />
            <el-table-column
              prop="goodsAbbr"
              label="物料名称"
              min-width="120"
            />
            <el-table-column
              prop="goodsModel"
              label="规格型号"
              min-width="80"
            />
            <el-table-column
              prop="goodsUnitName"
              label="计量单位"
              min-width="80"
              align="right"
            />
            <el-table-column
              prop="accountNumber"
              label="账存数量"
              align="right"
              min-width="100"
            />
            <el-table-column
              prop="makeNumber"
              label="实存数量"
              align="right"
              min-width="100"
            />
            <el-table-column label="单价(元)" align="right" min-width="60">
              <template #default="scope">
                {{ toFixedTwo(scope.row.price) }}
              </template>
            </el-table-column>
            <el-table-column
              prop="number"
              :label="type === 2 ? '盘盈数量' : '盘亏数量'"
              align="right"
              min-width="100"
            />
            <el-table-column
              prop="amount"
              :label="type === 2 ? '盘盈金额' : '盘亏金额'"
              align="right"
              min-width="100"
            >
              <template #default="scope">
                {{ toFixedTwo(scope.row.amount) }}
              </template>
            </el-table-column>
            <el-table-column
              prop="storehouseName"
              label="仓库名称"
              min-width="100"
              show-overflow-tooltip
            />
            <el-table-column
              prop="remark"
              label="备注"
              min-width="100"
              show-overflow-tooltip
            />
          </el-table>
        </div>
      </template>

      <template #footer>
        <div class="justify-between flex">
          <div class="footer-item">
            审核人：{{ baseData.checkUserName || '-' }}
          </div>
          <div class="footer-item">
            审核日期：{{ baseData.checkDate || '-' }}
          </div>
          <div class="footer-item">
            记账人：{{ baseData.keepAccounts || '-' }}
          </div>
          <div class="footer-item">制单人：{{ baseData.createBy || '-' }}</div>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script setup lang="ts">
import * as api from '@/api/inAndOutManagement'
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'
import { successMessage } from '@/utils/message'

const props = defineProps({
  type: {
    // 2盘盈1盘亏
    type: Number as PropType<1 | 2>,
    required: true,
  },
})

const data = reactive({
  baseSearch: {
    makeType: props.type,
    current: 1,
    size: 1,
  },
  baseTotal: 0,
  detailSearch: {
    makeCode: '',
    current: 1,
    size: 10,
  },
  detailTotal: 0,
  tableData: [],
  baseData: {},
})

const {
  baseSearch,
  baseTotal,
  detailSearch,
  detailTotal,
  tableData,
  baseData,
} = toRefs(data)

const prevPageEnable = computed(() => {
  return data.baseSearch.current > 1
})

const nextPageEnable = computed(() => {
  return data.baseSearch.current < data.baseTotal
})

function onCreated() {
  getList()
}

onCreated()

async function getList() {
  const res = await api.getInventoryMakeList(data.baseSearch)
  const baseData = res.data[0] || {}
  data.baseTotal = res.total
  data.baseData = baseData
  data.tableData = baseData.detail || []
}

async function onVerify() {
  const res = await api.approveMakeScheme({ makeId: data.baseData.id })
  successMessage('操作成功')
  getList()
}

async function onAdverse() {
  const res = await api.adverseMakeScheme({ makeId: data.baseData.id })
  successMessage('操作成功')
  getList()
}

function getSummaries(param) {
  const { columns, data: data1 } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    const filters = ['accountNumber', 'makeNumber', 'number', 'amount']
    const values = data1.map((item) => Number(item[column.property]))
    if (filters.includes(column.property)) {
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

function currentChange(d) {
  data.detailSearch.current = d
  getList()
}

function sizeChange(d) {
  data.detailSearch.size = d
  getList()
}
function onPrev() {
  if (data.baseSearch.current > 0) {
    data.baseSearch.current--
    nextTick(() => {
      getList()
    })
  }
}

function onNext() {
  data.baseSearch.current++
  data.detailSearch.current = 1
  nextTick(() => {
    getList()
  })
}
</script>

<style lang="scss" scoped>
.profit-list {
  .header {
    display: flex;
    justify-content: space-between;
    padding: 10px;
  }
  .border {
    height: 5px;
    border-bottom: 1px solid #000;
    border-top: 2px solid #000;
  }
  .header-card {
    padding: 10px;
    background: #ffffff;
    margin-bottom: 8px;
  }
  .header-item,
  .footer-item {
    min-width: 190px;
  }
  .footer-bar {
    padding: 6px 10px;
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
    padding: 6px 10px;
  }
  .footer {
    padding-right: 20px;
    justify-content: flex-end;
  }
}
</style>
