<!--
 * @Author: bowen
 * @Date: 2023-03-01 16:10:23
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 09:07:34
 * @Description: file content
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import { manageStore } from '../store/index'
const { manageState, handleSearch, handleReset, addEditClick, getModuleOptions } = manageStore()
const { enumMap, initEnum } = useEnum()
initEnum()
getModuleOptions()
</script>
<template>
  <QueryBox :has-add="true" :has-more="true" add-perm-name="noPerm" @search="handleSearch" @reset="handleReset"
    @add="addEditClick('add',{})">
    <template #show>
      <QueryItem label="来源">
        <el-select v-model="manageState.search.flagZfb" style="width: 100%" placeholder="请选择" clearable filterable>
          <el-option v-for="item in enumMap['CollegeSourceEnum']" :key="item.code" :label="item.label"
            :value="item.code" />
        </el-select>
      </QueryItem>
      <QueryItem label="课程标题">
        <el-input v-model="manageState.search.courseName" style="100%" clearable placeholder="请输入项目名称" />
      </QueryItem>
      <QueryItem label="模块名称">
        <el-cascader v-model="manageState.search.moduleList" :options="manageState.enumObj.moduleOptions" :props="manageState.enumObj.props" />
      </QueryItem>
    </template>
    <template #hide>
      <QueryItem label="是否为任务">
        <el-select v-model="manageState.search.flagTask" style="width: 100%" placeholder="请选择" clearable filterable>
          <el-option v-for="item in manageState.enumObj.iftestList" :key="item.code" :label="item.value"
            :value="item.code" />
        </el-select>
      </QueryItem>
      <QueryItem label="上传时间">
        <el-date-picker v-model="manageState.search.uploadDates" style="width: 100%" class="selected-time"
          type="daterange" value-format="YYYY-MM-DD" range-separator="至" start-placeholder="开始日期"
          end-placeholder="结束日期" />
      </QueryItem>
      <QueryItem label="讲师姓名">
        <el-input v-model="manageState.search.lecturerUserName" placeholder="请输入"/>
      </QueryItem>
    </template>
    <template #addBtn>
      <el-button type="success" @click="addEditClick">新 增</el-button>
    </template>
  </QueryBox>
</template>
<style lang="scss" setup>
.module-style {
  display: flex;
}
</style>
