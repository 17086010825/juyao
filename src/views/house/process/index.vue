<!--
 * @Description: 业务审核
 * @Date: 2023-03-02 08:18:24
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-17 09:41:00
 * @FilePath: \juyao-business\src\views\house\process\index.vue
-->
\
<script lang="ts" setup>
import Table from '@/views/house/process/components/Table.vue'
import useEnum from '@/hook/useEnum'
import { useProcessStore } from '@/views/house/process/store/useProcessStore'
const { processState, page, handleCurrentChange, sizeChange, onSearch, onReset, getList } = useProcessStore()
const { initEnum, enumMap } = useEnum()
const tabList = ref([])

setTimeout(() => {
  tabList.value = enumMap.value['HouseAuditExamineEnum']
  tabList.value.unshift({ code: 99, label: '全部' })
  tabList.value.pop()
}, 1000)
initEnum()
getList()
</script>
<template>
  <el-tabs v-model="page.status" type="card" class="demo-tabs">
    <el-tab-pane v-for="item in tabList" :key="item.code" :label="item.label" :name="item.code">
      <TableBox
        :loading="processState.loading"
        :total="processState.total"
        :current="page.current"
        :size="page.size"
        @currentChange="handleCurrentChange"
        @sizeChange="sizeChange"
      >
        <template #header>
          <QueryBox :has-more="false" :has-add="false" @search="onSearch" @reset="onReset">
            <template #show>
              <QueryItem label="房源类型">
                <el-select style="width: 100%" v-model="processState.listQuery.houseType" placeholder="请选择房源类型">
                  <el-option
                    v-for="item in enumMap['HouseingTypeEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="业务类型">
                <el-select
                  style="width: 100%"
                  v-model="processState.listQuery.approvalType"
                  placeholder="请选择业务类型"
                >
                  <el-option
                    v-for="item in enumMap['HouseAuditTypeEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
              </QueryItem>
              <QueryItem label="房源编号">
                <el-input v-model="processState.listQuery.codeDeal" placeholder="请输入房源编号" />
              </QueryItem>
              <QueryItem label="申请人">
                <PeopleSearch ref="peopleSearchRef" v-model="processState.listQuery.userId" />
              </QueryItem>
              <QueryItem label="申请部门">
                <DeptSearch ref="peopleSearchRef" v-model="processState.listQuery.deptId" />
              </QueryItem>
              <QueryItem label="申请时间">
                <el-date-picker
                  v-model="processState.listQuery.applicantDate"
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
              <QueryItem label="审核人">
                <PeopleSearch ref="peopleSearchRef" v-model="processState.listQuery.processId" />
              </QueryItem>
              <QueryItem label="审核时间">
                <el-date-picker
                  v-model="processState.listQuery.auditDate"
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
            </template>
          </QueryBox>
        </template>
        <template #default="{ maxHeight }">
          <Table :table-data="processState.tableData" :max-height="maxHeight" />
        </template>
        <template #footer />
      </TableBox>
    </el-tab-pane>
  </el-tabs>
</template>
