<!--
 * @Description: 无效客源审核-已驳回Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 16:58:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 09:01:15
-->
<script setup lang="ts">
import useTabReject from '@/views/customer/verify/invalid/hook/useTabReject'
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'

const { jumpQuery } = useJump()
const {
  enumMap,
  invalidState,
  setMaxHeight,
  initEnums,
  getList,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
} = useTabReject()

watch(
  () => invalidState.search.brokerIds,
  (nVal) => {
    invalidState.search.brokerId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)
watch(
  () => invalidState.search.brokerDeptIds,
  (nVal) => {
    invalidState.search.brokerDeptId = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

const init = () => {
  initEnums()
  getList()
}

init()
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="invalidState.total"
    :current="invalidState.search.current"
    :size="invalidState.search.size"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="客源">
            <el-input v-model="invalidState.search.guestInfo" placeholder="客源名称、电话模糊搜索" />
          </QueryItem>
          <QueryItem label="需求类型">
            <el-select
              v-model="invalidState.search.demandType"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['NeedTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="申请人">
            <PeopleSearch ref="peopleSearchRef" v-model="invalidState.search.brokerIds" multiple />
          </QueryItem>
          <QueryItem label="申请人部门">
            <DeptSearch ref="deptSearchRef" v-model="invalidState.search.brokerDeptIds" multiple />
          </QueryItem>
          <QueryItem label="无效原因">
            <el-select v-model="invalidState.search.invalidType" placeholder="请选择" filterable class="jy-el-select">
              <el-option
                v-for="item in enumMap['InPondInvalidTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="申请时间">
            <el-date-picker
              v-model="invalidState.search.invalidApplyTime"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
              size="default"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
            />
          </QueryItem>
          <QueryItem label="审核时间">
            <el-date-picker
              v-model="invalidState.search.invalidAuditTime"
              type="daterange"
              unlink-panels
              range-separator="至"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              :shortcuts="shortcuts"
              size="default"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
            />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table ref="tableRef" border row-key="id" :data="invalidState.tableData" :max-height="invalidState.maxHeight">
      <el-table-column label="姓名" min-width="100">
        <template #default="{ row }">
          {{ row.guestName }}
        </template>
      </el-table-column>
      <el-table-column label="意愿" min-width="80">
        <template #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.details" :key="index" class="child-row">
              <el-rate
                :model-value="c[`demandLevel`]"
                :max="3"
                size="large"
                disabled
                text-color="#ff9900"
                disabled-void-color="#ccc"
              />
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column label="详细需求" min-width="300">
        <template #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.details" :key="index" class="child-row">
              <span>{{ c[`detail`] }}</span>
            </div>
          </div>
        </template>
      </el-table-column>
      <el-table-column prop="createByName" label="申请人" min-width="100" />
      <el-table-column prop="invalidTypeName" label="无效原因" min-width="100" />
      <el-table-column prop="invalidRemark" label="说明" min-width="100" />
      <el-table-column prop="invalidApplyTime" label="申请时间" min-width="100" />
      <el-table-column prop="invalidAuditTime" label="审核时间" min-width="100" />
    </el-table>
  </TableBox>
</template>

<style lang="scss" scoped>
.child-row-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  .child-row {
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    line-height: 40px;
  }
}
</style>
