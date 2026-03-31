<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-08 08:24:06
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-02 14:35:56
 * @FilePath: \juyao-platform\src\views\personnel\setting\weeklyBatch\BillsConfig.vue
 * @Description: 周批次设置
-->
<script lang="ts" setup>
import AddWeekly from '@/views/personnel/setting/weeklyBatch/dialog/AddWeekly.vue'
import { PERM } from '@/directives/permission/Perm'
import { useWeeklyStore } from '@/views/personnel/setting/weeklyBatch/store/useWeeklyStore'
const {
  weeklyState,
  getInit,
  columnList,
  delFun,
  enumMap,
  dialogState,
  getList,
  handleCurrentChange,
  sizeChange,
  search,
  resetFun,
} = useWeeklyStore()
getInit()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="weeklyState.loading"
      :total="weeklyState.total"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          add-name="周批次设置"
          @add="dialogState.addWeeklyDialog = true"
          @search="search"
          @reset="resetFun"
        >
          <template #show>
            <QueryItem label="批次号">
              <el-input v-model="weeklyState.listQuery.batchCode" placeholder="请输入批次号" />
            </QueryItem>
            <QueryItem label="日期类型">
              <el-select v-model="weeklyState.listQuery.dateType" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['WageBatchTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <el-date-picker
                v-model="weeklyState.listQuery.dateList"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="weeklyState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            align="center"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width"
          />
          <el-table-column min-width="100" label="操作" fixed="right" align="center">
            <template #default="{ row }">
              <el-button v-auth="[row.butPcPerm, PERM.delete]" link type="danger" @click="delFun(row)">删除</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 周批次设置 -->
    <AddWeekly v-if="dialogState.addWeeklyDialog" @on-cancel="dialogState.addWeeklyDialog = false" @getList="getList" />
  </div>
</template>
