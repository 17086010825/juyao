<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 10:17:40
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-07 14:08:49
 * @FilePath: \juyao-platform\src\views\port\recon\components\statistics.vue
 * @Description: 每日对账-统计
-->
<script lang="ts" setup>
import { useStatistics } from '../hooks'
const { listSearch, state, onSearch, onReset, getList, getPortSupplier, enumMap } = useStatistics()
getList()
getPortSupplier()
</script>
<template>
  <TableBox :show-setting="false" :loading="state.listLoading" :show-add="false">
    <template #header>
      <QueryBox :has-more="true" :has-a-d-d="false" :pagination="false" @search="onSearch" @reset="onReset">
        <template #show>
          <QueryItem label="时间">
            <el-date-picker
              v-model="listSearch.queryDate"
              class="w150 mb10"
              type="date"
              clearable
              value-format="YYYY-MM-DD"
              placeholder="时间"
          /></QueryItem>
          <QueryItem label="供应商">
            <el-select v-model="listSearch.portSupplier" class="w150" placeholder="供应商" clearable>
              <el-option
                v-for="item in enumMap['post_supplier']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              /> </el-select
          ></QueryItem>
        </template>
        <template #hide>
          <QueryItem label="端口名称">
            <el-input v-model="listSearch.portName" class="w150 mb10" type="text" placeholder="端口名称"
          /></QueryItem>
          <QueryItem label="端口代码">
            <el-input v-model="listSearch.portCode" class="w150 mb10" type="text" placeholder="端口代码"
          /></QueryItem>
        </template>
      </QueryBox>
    </template>
    <template #tableHeader>
      <div class="data-view">
        <div>本月续费:{{ Number(state.listObj.thisMonthRenew).toFixed(2) }}元</div>
        <div>本月消耗:{{ Number(state.listObj.thisMonthConsume).toFixed(2) }}元</div>
        <div>本月余额:{{ Number(state.listObj.thisMonthBalance).toFixed(2) }}元</div>
      </div>
    </template>
    <template #default="{ maxHeight }">
      <el-table :data="state.listData" :style="{ height: maxHeight + 'px' }">
        <el-table-column prop="portName" label="端口名称" min-width="200" show-overflow-tooltip />
        <el-table-column prop="portCode" label="端口代码" min-width="100" />
        <el-table-column prop="portSupplierName" label="供应商" min-width="100" />
        <el-table-column label="单价(元)" align="right" width="150">
          <template #default="scope">
            {{ scope.row.portAmount ? scope.row.portAmount : 0.0 }}
          </template>
        </el-table-column>
        <el-table-column prop="aonsume" label="通过消耗数量" min-width="150" />
        <el-table-column label="通过消耗金额(元)" align="left" width="160">
          <template #default="scope">
            {{ scope.row.consumeAmount ? scope.row.consumeAmount : 0.0 }}
          </template>
        </el-table-column>
      </el-table>
    </template>
  </TableBox>
</template>
<style lang="scss" setup>
.data-view {
  display: flex;
  align-items: center;
  margin-bottom: 10px;
  div {
    line-height: 22px;
    font-size: 14px;
    color: #333;
    margin-right: 20px;
  }
}
</style>
