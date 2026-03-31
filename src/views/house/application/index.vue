<!--
 * @Description: 业务申请记录
 * @Date: 2023-03-09 10:40:29
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-16 13:28:13
 * @FilePath: \juyao-business\src\views\house\application\index.vue
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import { useJump } from '@/hook'
import { useApplicationStore } from '@/views/house/application/store/useApplicationStore'
const {
  appState,
  page,
  searchParams,
  handleCurrentChange,
  sizeChange,
  onSearch,
  onReset,
  getList,
} = useApplicationStore()
const { initEnum, enumMap } = useEnum()
const { jumpQuery } = useJump()

initEnum()
getList()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="appState.loading"
      :total="appState.total"
      :current="page.current"
      :size="page.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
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
                style="width: 100%"
                v-model="searchParams.houseType"
                placeholder="请选择"
              >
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
                v-model="searchParams.approvalType"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['HouseAuditTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="房源编号">
              <el-input
                v-model="searchParams.codeDeal"
                placeholder="请输入详细说明"
              />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select
                style="width: 100%"
                v-model="searchParams.auditState"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['HouseAuditExamineEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核时间">
              <el-date-picker
                v-model="searchParams.auditDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="申请时间">
              <el-date-picker
                v-model="searchParams.applicantDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="申请人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="searchParams.userId"
              />
            </QueryItem>
            <QueryItem label="申请部门">
              <DeptSearch ref="peopleSearchRef" v-model="searchParams.deptId" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :data="appState.tableData"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column
            fixed
            label="房源编号"
            prop="codeDeal"
            min-width="120"
          >
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="jumpQuery('secondHandDetail', { id: row.houseId })"
                >{{ row.codeDeal }}</el-button
              >
            </template>
          </el-table-column>
          <el-table-column
            label="房源类型"
            min-width="140"
            prop="houseTypeName"
          />
          <el-table-column
            label="业务类型"
            min-width="150"
            prop="approvalTypeName"
          />
          <el-table-column
            prop="applicantUserName"
            label="申请人"
            min-width="120"
          />
          <el-table-column
            label="申请时间"
            prop="applicantTime"
            align="right"
            min-width="180"
          />
          <el-table-column
            label="审核人"
            prop="auditUserName"
            min-width="120"
          />
          <el-table-column label="审核时间" prop="auditTime" min-width="170" />
          <el-table-column min-width="100" label="审核状态">
            <template #default="{ row }">
              <DotStatus
                :options="{
                  1: 'wait',
                  2: 'complete',
                  3: 'fail',
                  4: 'complete',
                }"
                :status="row.auditState"
              >
                {{
                  enumMap['HouseAuditExamineEnum']?.find(
                    (i) => i.code === row.auditState,
                  ).label
                }}
              </DotStatus>
            </template>
          </el-table-column>

          <el-table-column
            label="驳回原因"
            prop="rejectReason"
            min-width="150"
            show-overflow-tooltip
          >
            <template #default="{ row }">{{
              row.rejectReason || '-'
            }}</template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>
