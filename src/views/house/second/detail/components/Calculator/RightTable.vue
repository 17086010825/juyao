<!--
 * @Description: Do not edit
 * @Date: 2023-03-10 11:28:02
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 09:20:28
 * @FilePath: \juyao-business\src\views\house\second\detail\components\Calculator\RightTable.vue
-->
<script lang="ts" setup>
defineProps({
  tableObj: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
</script>
<template>
  <div>
    <header>
      <div>贷款总额：{{ tableObj.loanMoney }}</div>
      <div>还款总额：{{ tableObj.totalMoney }}</div>
      <div>利息总额：{{ tableObj.totalInterests }}</div>
    </header>
    <div id="table-id">
      <el-table
        v-loading="tableObj.loading"
        :data="tableObj.mouthDetailList"
        element-loading-text="拼命加载中"
        fit
        stripe
        class="hz-house-table"
        height="350px"
      >
        <el-table-column
          align="center"
          prop="typeName"
          label="期次"
          width="80px"
        >
          <template #default="scope">{{ scope.$index + 1 }}</template>
        </el-table-column>
        <el-table-column align="center" prop="total" label="月供总额（元）" />
        <el-table-column align="center" prop="capital" label="月供本金（元）">
          <template #default="{ row }">
            {{ row.capital || 0.0 }}
          </template>
        </el-table-column>
        <el-table-column align="center" prop="interest" label="月供利息（元）">
          <template #default="{ row }">
            {{ row.interest || 0.0 }}
          </template>
        </el-table-column>
        <el-table-column align="center" prop="surplus" label="剩余总额（元）">
          <template #default="{ row }">
            {{ row.surplus || 0.0 }}
          </template>
        </el-table-column>
      </el-table>
    </div>
  </div>
</template>
<style lang="scss" scoped>
header {
  flex-grow: 1;
  background-color: #e4e7ec;
  padding: 20px 40px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: 10px;
}
</style>
