<template>
  <div>
    <main class="main hz-mb40">
      <div ref="tableRef">
        <Bill2 :has-footer="true" :sub-total="item.total">
          <template #header>
            <div>单据日期: {{ timeFilter(item.createTime) }}</div>
            <div>单据编号: {{ item.code }}</div>
            <div>合同编号: {{ item.dealCode }}</div>
            <div>工程地址: {{ item.address }}</div>
          </template>
          <template #footer>
            <div>制单人: {{ item.stylistName }}</div>
            <div>预算员审核: {{ item.budgeterName }}</div>
            <div>签约店长审核: {{ item.shopManagerName }}</div>
            <div>行政经理审核: {{ item.auditName }}</div>
          </template>
          <template #content>
            <div>
              <el-table
                :height="item.tableHeight"
                :span-method="(data) => objectSpanMethod(data, item)"
                :data="item.dmbdList"
                border
              >
                <el-table-column label="功能区域">
                  <template #default="{ row }">
                    {{ row.functionalAreaName }}
                  </template>
                </el-table-column>
                <el-table-column label="序号" type="index" width="80" align="center" />
                <el-table-column label="编码" prop="materialsCode" min-width="150" />
                <el-table-column label="名称" prop="name" min-width="100" />
                <el-table-column label="供应商" prop="supplierName" min-width="80" />
                <el-table-column label="品牌" prop="brand" />
                <el-table-column label="规/型" prop="specification" min-width="80" />
                <el-table-column label="单位" prop="unit" min-width="80" />
                <el-table-column label="已提量" prop="alreadyAmount" min-width="100" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.alreadyAmount) }}
                  </template>
                </el-table-column>
                <el-table-column label="应提量" prop="budgetAmount" min-width="100" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.budgetAmount) }}
                  </template>
                </el-table-column>
                <el-table-column label="单价" prop="price" min-width="90" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.price) }}
                  </template>
                </el-table-column>
                <el-table-column label="金额" prop="subtotal" min-width="90" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.subtotal) }}
                  </template>
                </el-table-column>
                <el-table-column label="备注" prop="remark" min-width="200">
                  <template #default="{ row }">
                    {{ row.remark || '-' }}
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </template>
        </Bill2>
      </div>
      <div style="border-bottom: 1px dashed #ccc" />
    </main>
  </div>
</template>

<script setup lang="ts">
import { timeFilter, toFixedTwo } from '@/utils/utils'
const props = defineProps({
  item: {
    type: Object,
    default() {
      return {
        dmbdList: [],
      }
    },
  },
})
const state = reactive({
  spanArr: [] as any,
  pos: '' as any,
})
const { spanArr, pos } = toRefs(state)

const getSpanArr = (data = []) => {
  // data就是我们从后台拿到的数据
  for (let i = 0; i < data.length; i++) {
    if (i === 0) {
      state.spanArr.push(1)
      state.pos = 0
    } else {
      // 判断当前元素与上一个元素是否相同
      if (data[i].functionalArea === data[i - 1].functionalArea) {
        state.spanArr[state.pos] += 1
        state.spanArr.push(0)
      } else {
        state.spanArr.push(1)
        state.pos = i
      }
    }
  }
}
/**
 * @desc 合并方法
 */
const objectSpanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (columnIndex === 0) {
    const _row = state.spanArr[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      // [0,0] 表示这一行不显示， [2,1]表示行的合并数
      rowspan: _row,
      colspan: _col,
    }
  }
}

getSpanArr(props.item.dmbdList)
</script>

<style scoped lang="scss"></style>
