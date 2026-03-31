<!--
 * @Description: 跟进记录
 * @Date: 2023-02-07 18:04:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 09:42:28
 * @FilePath: \juyao-business\src\views\house\second\follow\index.vue
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import { useFollowStore } from '@/views/house/second/follow/store/useFollowStore'
import TableVue from '@/views/house/second/follow/components/TableVue.vue'
const { followState, sizeChange, handleCurrentChange, onSearch, onReset, getList } = useFollowStore()
const { initEnum, enumMap } = useEnum()

initEnum()
getList()
</script>
<template>
  <TableBox :show-setting="false" :loading="followState.loading" :show-add="false" :total="followState.tableTotal"
    :current="followState.page.current" :size="followState.page.size" @size-change="sizeChange"
    @currentChange="handleCurrentChange">
    <template #header>
      <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
        <template #show>
          <QueryItem label="小区名称">
            <el-input v-model="followState.listParams.villageName" type="text" placeholder="请输入" />
          </QueryItem>
          <QueryItem label="房源编号">
            <el-input v-model="followState.listParams.codeDeal" type="text" placeholder="请输入" />
          </QueryItem>
          <QueryItem label="跟进方式">
            <el-select v-model="followState.listParams.followWays" style="width: 96%" placeholder="请选择" clearable
              multiple>
              <el-option v-for="item in enumMap['follow_type']" :key="item.code" :label="item.label" :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="跟进时间">
            <el-date-picker v-model="followState.listParams.followDate" type="daterange" range-separator="至"
              start-placeholder="开始时间" end-placeholder="结束时间" value-format="YYYY-MM-DD" />
          </QueryItem>
          <QueryItem label="跟进人">
            <PeopleSearch ref="peopleSearchRef" v-model="followState.listParams.userIds" />
          </QueryItem>
          <QueryItem label="跟进人部门">
            <DeptSearch ref="deptSearchRef" v-model="followState.listParams.deptIds" />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <template #default="{ maxHeight }">
      <TableVue :max-height="maxHeight" :table-data="followState.tableData" @refresh="getList" />
    </template>
  </TableBox>
</template>
