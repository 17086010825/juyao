<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 14:46:32
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 09:11:33
 * @FilePath: \juyao-platform\src\views\port\matching\BillsConfig.vue
 * @Description: 账号匹配
-->
<script lang="ts" setup>
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import AddDialog from '@/views/port/matching/dialog/AddDialog.vue'
import { useMatchingStore } from '@/views/port/matching/store/useMatchingStore'
const {
  mathState,
  onSearch,
  onReset,
  handleCurrentChange,
  sizeChange,
  onAdd,
  peopleChange,
  handleDeptChange,
  columnList,
  defaultParams,
} = useMatchingStore()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="mathState.loading"
      :total="mathState.total"
      :current="mathState.listQuery.current"
      :size="mathState.listQuery.size"
      @sizeChange="sizeChange"
      @currentChange="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" :has-add="true" @search="onSearch" @reset="onReset" @add="onAdd">
          <template #show>
            <QueryItem label="人员选择">
              <PeopleSearch v-model="mathState.listQuery.name" @update:modelValue="peopleChange" />
            </QueryItem>
            <QueryItem label="部门选择">
              <DeptSearch placeholder="请选择" :name="mathState.listQuery.deptName" @change="handleDeptChange" />
            </QueryItem>
            <QueryItem label="58经纪人ID">
              <el-input v-model="mathState.listQuery.id" placeholder="请输入58经纪人ID" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <!-- <template #tableHeader>
      <el-button @click="exportClick">导出</el-button>
      <el-button type="primary" dark @click="createBillFun">生成账单</el-button>
    </template> -->
      <template #default="{ maxHeight }">
        <el-table :data="mathState.tableData" :style="{ height: maxHeight + 'px' }">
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
    <AddDialog v-if="defaultParams.addDialog" @on-cancel="defaultParams.addDialog = false" />
  </div>
</template>
