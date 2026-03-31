<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 13:29:08
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-29 14:05:31
 * @FilePath: \juyao-platform\src\views\rent\expense\components\Table.vue
 * @Description: 费用摊销-table
-->
<script lang="ts" setup>
import moment from 'moment'
import { formatNumber, toDecimal } from '@/utils/number'
import { useExpenseStore } from '../store/index'
const { exState, toDetails } = useExpenseStore()
const props = defineProps({
  tableData: {
    type: Object,
    default: () => {
      return []
    },
  },
  maxHeight: Number,
})
const emit = defineEmits(['onUpdateAddress'])
const checkEnum = ref([
  { code: 0, name: '待复核' },
  { code: 1, name: '待审核' },
  { code: 2, name: '待收款' },
  { code: 3, name: '已收款' },
])
</script>
<template>
  <div id="xls-table">
    <el-table :style="{ height: maxHeight + 'px' }" border :data="exState.tableData">
      <el-table-column type="index" width="80" label="序号" />
      <el-table-column prop="documentNo" min-width="160" label="单据编号">
        <template #default="scope">
          <el-link v-if="true" type="primary" @click="toDetails(scope.row)">
            <!--                <el-link v-if="scope.row.amortizationDate" type="primary" @click="toDetails(scope.row)">-->
            {{ scope.row.documentNo }}</el-link
          >
          <div v-else>{{ scope.row.documentNo }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="depName" min-width="130" show-overflow-tooltip="" label="部门" />
      <el-table-column prop="houseAddress" min-width="180" show-overflow-tooltip="" label="部门地址">
        <template #default="scope">
          {{ scope.row.houseAddress ? scope.row.houseAddress : '-' }}
        </template>
      </el-table-column>
      <el-table-column label="摊销比例" show-overflow-tooltip="" min-width="180">
        <template #default="scope">
          <span v-for="(item, key) in scope.row.deptProportions" :key="key">
            <span v-for="(item1, key1) in item" :key="key1"> {{ key1 }}:{{ (item1 * 100).toFixed(2) }}% </span>
          </span>
        </template>
      </el-table-column>
      <el-table-column prop="documentDate" min-width="100" label="单据日期">
        <template #default="scope">
          {{ scope.row.documentDate ? moment(scope.row.documentDate, 'YYYYMMDDhhmmss').format('YYYY-MM-DD') : '-' }}
        </template>
      </el-table-column>
      <el-table-column prop="abstracts" min-width="300" show-overflow-tooltip="" label="摘要" />
      <el-table-column prop="amountOfMoney" min-width="130" align="right" label="费用金额">
        <template #default="scope">
          {{ Number(scope.row.amountOfMoney || 0).toFixed(6) }}
        </template>
      </el-table-column>
      <el-table-column prop="createByName" min-width="100" label="制单人" />
      <el-table-column prop="auditUserName" min-width="100" label="审核人" />
      <el-table-column prop="amortizationDate" min-width="100" label="摊销日期">
        <template #default="scope">
          {{
            scope.row.amortizationDate ? moment(scope.row.amortizationDate, 'YYYYMMDDhhmmss').format('YYYY-MM-DD') : '-'
          }}
        </template>
      </el-table-column>
      <el-table-column fixed="right" min-width="100" align="right" label="操作">
        <template #default="{ row }">
          <el-link v-if="row.storeId === 0" type="primary" @click="emit('onUpdateAddress', row)">修改地址</el-link>
        </template>
      </el-table-column>
    </el-table>
  </div>
</template>
<style lang="scss" setup>
.text {
  margin-right: 10px;
}
.editBtn {
  display: flex;
  justify-content: flex-end;
  grid-gap: 10px;
}
</style>
