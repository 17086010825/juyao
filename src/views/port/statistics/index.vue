<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-09 11:14:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 09:09:42
 * @FilePath: \juyao-platform\src\views\port\statistics\BillsConfig.vue
 * @Description: 端口统计
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import AddDialog from './dialog/AddDialog.vue'
import { useStatisticsStore } from '@/views/port/statistics/store/useStatisticsStore'
const {
  statisticState,
  handleCurrentChange,
  onSearch,
  onReset,
  columnList,
  sizeChange,
  initEnum,
  enumMap,
  peopleChange,
  handleDeptChange,
  dialogParams,
  onAdd,
} = useStatisticsStore()

initEnum()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="statisticState.loading"
      :total="statisticState.total"
      :current="statisticState.listQuery.current"
      :size="statisticState.listQuery.size"
      @sizeChange="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <!-- TODO:has-add文职权限有新增 -->
        <QueryBox :has-more="true" :has-add="true" @search="onSearch" @reset="onReset" @add="onAdd">
          <template #show>
            <!-- TODO:本人权限  -->
            <QueryItem label="端口名称">
              <el-select v-model="statisticState.listQuery.portSupplier" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                /> </el-select
            ></QueryItem>
            <!-- TODO:本人以上权限，文职权限 -->
            <QueryItem label="人员选择">
              <PeopleSearch :model-value="statisticState.listQuery.name" @update:modelValue="peopleChange" />
            </QueryItem>
            <QueryItem label="部门选择">
              <DeptSearch placeholder="请选择" :name="statisticState.listQuery.deptName" @change="handleDeptChange" />
            </QueryItem>
            <QueryItem label="58商品名称">
              <el-select v-model="statisticState.listQuery.portSupplier" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="服务时间">
              <el-date-picker
                v-model="statisticState.listQuery.time"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="开通形式">
              <el-select v-model="statisticState.listQuery.portSupplier" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['post_supplier']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <!-- <template #tableHeader>
      <el-button @click="exportClick">导出</el-button>
      <el-button type="primary" dark @click="createBillFun">生成账单</el-button>
    </template> -->
      <template #default="{ maxHeight }">
        <el-table :data="statisticState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column
            v-for="item in columnList"
            :key="item.prop"
            :prop="item.prop"
            :label="item.label"
            :min-width="item.minWidth"
          />
        </el-table>
      </template>
    </TableBox>
    <AddDialog v-if="dialogParams.addDialog" @on-cancel="dialogParams.addDialog = false" />
  </div>
</template>
