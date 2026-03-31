<!--
 * @Description: 面试记录
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-29 14:51:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 13:45:41
-->
<script setup lang="ts">
import Table from '@/views/personnel/biographical/record/component/Table.vue'
import { useRecordStore } from '@/views/personnel/biographical/record/store/useRecordStore'
const {
  recordState,
  page,
  handleCurrentChange,
  sizeChange,
  onSearch,
  onReset,
  dateTypeList,
  geList,
  initEnum,
  enumMap,
} = useRecordStore()
geList()
initEnum()
const tabList = ref()
setTimeout(() => {
  tabList.value = enumMap['ResumeInterviewStatusEnum']
  console.log(
    "🚀 ~ file: index.vue:29 ~ setTimeout ~ enumMap['ResumeInterviewStatusEnum']:",
    enumMap['ResumeInterviewStatusEnum'],
  )
  tabList.value.unshift({ code: 99, label: '全部' })
  tabList.value.pop()
}, 1000)
</script>

<template>
  <div>
    <el-tabs v-model="page.checkState" type="card">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.code"
        :label="item.label"
        :name="item.code"
      >
        <TableBox
          :show-setting="false"
          :total="recordState.total"
          :current="page.current"
          :size="page.size"
          @currentChange="handleCurrentChange"
          @sizeChange="sizeChange"
        >
          <template #header>
            <QueryBox
              :has-more="false"
              :has-add="false"
              @search="onSearch"
              @reset="onReset"
            >
              <template #show>
                <QueryItem label="">
                  <el-select
                    style="width: 150px"
                    v-model="recordState.dataType"
                    placeholder="Select"
                  >
                    <el-option
                      v-for="item in dateTypeList"
                      :key="item.id"
                      :label="item.name"
                      :value="item.id"
                    />
                  </el-select>
                  <el-date-picker
                    v-if="recordState.dataType === 1"
                    v-model="recordState.listQuery.date"
                    type="daterange"
                    unlink-panels
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    size="default"
                    format="YYYY/MM/DD"
                    value-format="YYYY-MM-DD"
                  />
                  <el-date-picker
                    v-else
                    v-model="recordState.listQuery.time"
                    type="datetimerange"
                    range-separator="至"
                    start-placeholder="开始日期"
                    end-placeholder="结束日期"
                    format="YYYY/MM/DD hh:mm:ss"
                    value-format="YYYY-MM-DD hh:mm:ss"
                  />
                </QueryItem>
                <QueryItem label="应聘岗位">
                  <DeptSearch
                    multiple
                    ref="deptSearchRef"
                    v-model="recordState.listQuery.postIds"
                  />
                </QueryItem>
                <QueryItem label="面试地点">
                  <DeptSearch
                    ref="deptSearchRef"
                    v-model="recordState.listQuery.addressIds"
                  />
                </QueryItem>
              </template>
            </QueryBox>
          </template>

          <template #default="{ maxHeight }">
            <Table
              :max-height="maxHeight"
              :table-data="recordState.tableData"
              @endInterview="geList"
            />
          </template>
          <template #footer />
        </TableBox>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped></style>
