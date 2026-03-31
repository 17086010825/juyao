<template>
  <div v-loading="loading" class="inventory-container">
    <div class="container">
      <TableBox
        :total="total"
        :page-size="search.size"
        :current-page="search.current"
        @current-change="(current) => onPageChange({ current })"
        @size-change="(size) => onPageChange({ size })"
      >
        <template #header>
          <!--          <DownExcel-->
          <!--            filename="即时库存"-->
          <!--            :is-all="true"-->
          <!--            @down="(e) => timeInventoryExport(search).then((res) => e(res))"-->
          <!--          />-->
          <QueryBox
            class="search-form"
            :has-more="false"
            @search="onSearch"
            @reset="onReset"
          >
            <template #show>
              <QueryItem label="物料代码">
                <!--            v-interage="2"-->
                <el-input
                  v-model="search.goodsCode"
                  placeholder="请输入物料代码"
                />
              </QueryItem>
              <QueryItem label="物料名称">
                <el-input
                  v-model="search.goodsAbbr"
                  placeholder="请输入物料名称"
                />
              </QueryItem>
              <QueryItem label="仓库代码">
                <!--            v-interage-->
                <el-input
                  v-model="search.houseCode"
                  placeholder="请输入仓库代码"
                />
              </QueryItem>
              <QueryItem label="仓库名称">
                <el-input
                  v-model="search.houseName"
                  placeholder="请输入仓库名称"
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
                prop="goodsCode"
                label="物料代码"
                min-width="180"
              />
              <el-table-column
                prop="goodsAbbr"
                label="物料名称"
                min-width="120"
              />
              <el-table-column
                prop="goodsModel"
                label="规格型号"
                min-width="100"
              />
              <el-table-column
                prop="houseCode"
                label="仓库代码"
                min-width="100"
              />
              <el-table-column
                prop="houseName"
                label="仓库名称"
                min-width="100"
              />
              <el-table-column
                prop="goodsUnitName"
                label="单位"
                min-width="80"
              />
              <el-table-column
                prop="immediateNumber"
                label="数量"
                min-width="80"
                header-align="center"
                align="right"
              />
              <el-table-column
                prop="remark"
                label="备注"
                min-width="120"
                header-align="center"
              />
            </el-table>
          </div>
        </template>
      </TableBox>
    </div>
  </div>
</template>

<script setup lang="ts">
import * as api from '@/api/inAndOutManagement'
import { isLoading as loading } from '@/utils/http'
import { timeInventoryExport } from '@/api/export'
import { deepClone } from '@hz_org/utils'
const data = reactive({
  search: {
    current: 1,
    size: 20,
    goodsCode: '',
    goodsAbbr: '',
    houseCode: '',
    houseName: '',
  },
  tableData: [],
  total: 0,
  enumType: {
    1: '期初',
    2: '入库',
    3: '出库',
  },
})
const { search, tableData, total, enumType } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()
const state = reactive({
  name: 123,
})

function getList() {
  api.inventoryImmediateList(data.search).then((res) => {
    data.total = res.total
    converTableData(res.data)
  })
}

function converTableData(params) {
  const list = []
  const enumType = data.enumType
  params.forEach((item, index) => {
    item.children.forEach((c, i) => {
      delete c.children
      c.uuid = `child-${index}-${i}`
      c.goodsCode = `【${enumType[c.type]}】${c.code}`
    })
    // 子树增加小计
    item.children.push({
      goodsAbbr: '-',
      goodsCode: '小计',
      goodsId: '-',
      goodsModel: '-',
      goodsModelName: '-',
      goodsParentCode: '-',
      goodsUnit: '-',
      goodsUnitName: '-',
      houseCode: '-',
      houseId: '-',
      houseName: '-',
      immediateNumber: item.immediateNumber,
      supplierId: '-',
      supplierName: '-',
      uuid: `child-${index + 1}`,
    })
    list.push({ ...item, uuid: `uuid-${index}` })
  })
  data.tableData = list
}

function getSummaries(param) {
  const { columns, data: params } = param
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    const values = params.map((item) => Number(item[column.property]))
    if (column.property === 'immediateNumber') {
      sums[index] = values.reduce((prev, curr) => {
        const value = Number(curr)
        if (!Number.isNaN(value)) {
          return Number(Number(prev || 0) + Number(curr || 0)).toFixed(0)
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
  data.search = {
    current: 1,
    size: 20,
    goodsCode: '',
    goodsAbbr: '',
    houseCode: '',
    houseName: '',
  }
}

function onPageChange({ current, size }: { current?; size? }) {
  if (current != null) {
    data.search.current = current
  }
  if (size != null) {
    data.search.size = size
  }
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
