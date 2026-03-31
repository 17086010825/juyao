<!--
 * @Author: bowen
 * @Date: 2022-09-27 10:34:32
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 18:14:43
 * @Description: 过户状态
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'

const clearDept = ref(false)
const clearUser = ref(false)

const { payMode, transferNode, searchParams } = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
getTableList()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}

/**
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  console.log(row)
}
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-add="false"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="成交日期">
              <el-date-picker
                v-model="searchParams.signDateList"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="完成状态">
              <el-select v-model="searchParams.status" placeholder="完成状态">
                <el-option :value="1" label="未完成" />
                <el-option :value="2" label="已完成" />
                <el-option :value="3" label="驳回" />
              </el-select>
            </QueryItem>
            <QueryItem label="进度名称">
              <el-select
                v-model="searchParams.transferNode"
                placeholder="进度名称"
                class="w150"
                filterable
              >
                <el-option
                  v-for="item in transferNode"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="所属部门"> 替换成DeptSearch组件 </QueryItem>
            <QueryItem label="所属用户"> (替换成PeopleSearch组件) </QueryItem>
            <QueryItem label="操作日期">
              <el-date-picker
                v-model="searchParams.operateDateList"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="预计日期">
              <el-date-picker
                v-model="searchParams.planDateList"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="付款方式">
              <el-select
                v-model="searchParams.payMode"
                placeholder="付款方式"
                class="w150"
              >
                <el-option
                  v-for="item in payMode"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="合同编号">
              <el-input
                v-model="searchParams.a"
                placeholder="合同编号"
                class="w150"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="tableData"
          :max-height="maxHeight"
          @handle-detail="handleDetail"
        />
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
