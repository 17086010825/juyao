<!--
 * @Description: vr审核
 * @Date: 2023-02-15 16:53:27
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-17 09:54:00
 * @FilePath: \juyao-business\src\views\house\vrExmain\index.vue
-->
<script lang="ts" setup>
import Table from '@/views/house/vrExmain/components/Table.vue'
import { useVRExmainStore } from '@/views/house/vrExmain/store/useVRExmainStore'
import useEnum from '@/hook/useEnum'
const {
  vrState,
  searchParams,
  handleCurrentChange,
  sizeChange,
  onSearch,
  onReset,
  getList,
} = useVRExmainStore()
const { initEnum, enumMap } = useEnum()
const tabList = ref([])

setTimeout(() => {
  tabList.value = enumMap.value['CheckStatusEnum']
  tabList.value.unshift({ code: 99, label: '全部' })
  tabList.value.pop()
}, 1000)
initEnum()
getList()
</script>
<template>
  <div>
    <el-tabs v-model="searchParams.checkState" type="card">
      <el-tab-pane
        v-for="item in tabList"
        :key="item.code"
        :label="item.label"
        :name="item.code"
      >
        <TableBox
          :show-setting="false"
          :loading="vrState.loading"
          :total="vrState.total"
          :current="searchParams.current"
          :size="searchParams.size"
          @currentChange="handleCurrentChange"
          @sizeChange="sizeChange"
        >
          <template #header>
            <QueryBox
              :has-more="true"
              :has-add="false"
              @search="onSearch"
              @reset="onReset"
            >
              <template #show>
                <QueryItem label="房源类型">
                  <el-select
                    v-model="vrState.listQuery.houseTypes"
                    style="width: 100%"
                    multiple
                    placeholder="请选择房源类型"
                  >
                    <el-option
                      v-for="item in enumMap['HouseingTypeEnum']"
                      :key="item.code"
                      :label="item.label"
                      :value="item.code"
                    />
                  </el-select>
                </QueryItem>
                <QueryItem label="区域选择">
                  <ReCascader
                    v-model="vrState.listQuery.expectAreaCodes"
                    check-strictly
                    style="width: 100%"
                  />
                </QueryItem>
                <QueryItem label="小区名称">
                  <el-input
                    v-model="vrState.listQuery.villageName"
                    placeholder="请输入小区名称"
                  />
                </QueryItem>
                <QueryItem label="房源编号">
                  <el-input
                    v-model="vrState.listQuery.codeDeal"
                    placeholder="请输入房源编号"
                  />
                </QueryItem>
                <QueryItem label="上传人">
                  <PeopleSearch
                    ref="peopleSearchRef"
                    v-model="vrState.listQuery.userIds"
                  />
                </QueryItem>
              </template>
              <template #hide>
                <QueryItem label="上传人部门">
                  <DeptSearch
                    ref="deptSearchRef"
                    v-model="vrState.listQuery.deptIds"
                  />
                </QueryItem>
                <QueryItem label="上传时间">
                  <el-date-picker
                    v-model="vrState.listQuery.enteringTimeList"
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
                <QueryItem label="是否存在">
                  <el-select
                    v-model="vrState.listQuery.existence"
                    style="width: 100%"
                    placeholder="请选择"
                  >
                    <el-option label="是" :value="1" />
                    <el-option label="否" :value="0" />
                  </el-select>
                </QueryItem>
              </template>
            </QueryBox>
          </template>

          <template #default="{ maxHeight }">
            <Table :max-height="maxHeight" :table-data="vrState.tableData" />
          </template>
          <template #footer />
        </TableBox>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>
