<!--
 * @Description: 无效池 Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 14:37:08
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-30 16:09:12
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useTabInvalid from '@/views/customer/source/management/hook/useTabInvalid'
import useDialog from '@/hook/useDialog'

import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import AllocationInvalidDialog from '@/views/customer/source/management/dialog/AllocationInvalidDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  initEnums,
  columnList,
  tabInvalidState,
  setMaxHeight,
  initColumns,
  handleConfirmApply,
  requestBatchApply,
  closeAllocationDialog,
  handleSelect,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
  getList,
  requestColumnsChange,
  addMergeRowClass,
  handleSortChange,
} = useTabInvalid()

const tableRef = ref(null)

watch(
  () => tabInvalidState.search.firstBrokerIds,
  (nVal) => {
    tabInvalidState.search.firstBrokerId =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

const isDisabled = computed(() => {
  return tabInvalidState.checkedIds?.length === 0
})

const handleSubmitAllocation = () => {
  closeDialog('allocationDialog')
  getList
}

const handleInvalidChange = (row) => {
  tabInvalidState.search.isPrivate = row.isPrivate || 0
  tabInvalidState.search.deptId = row.id
}

const init = async () => {
  await initEnums()
  await initColumns()
  getList()
}

init()

defineExpose({
  refresh: getList,
})
</script>

<template>
  <div>
    <TableBox
      :total="tabInvalidState.total"
      :current="tabInvalidState.search.current"
      :size="tabInvalidState.search.size"
      :columns="columnList"
      content-padding="0"
      show-toolbar
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="客源信息">
              <el-input
                v-model.trim="tabInvalidState.search.guestInfo"
                placeholder="客户姓名、联系方式、客源编号"
              />
            </QueryItem>
            <QueryItem label="需求类型">
              <el-select
                v-model="tabInvalidState.search.demandType"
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
            <QueryItem label="原维护人">
              <PeopleSearch
                v-model="tabInvalidState.search.firstBrokerIds"
                multiple
              />
            </QueryItem>
            <QueryItem label="无效原因">
              <el-select
                v-model="tabInvalidState.search.inPondInvalidType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['InPondInvalidTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="无效池级别">
              <InvalidSearch
                v-model="tabInvalidState.search.deptIds"
                :check-strictly="true"
                @change="handleInvalidChange"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="进池时间">
              <el-date-picker
                v-model="tabInvalidState.search.inPondTime"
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
      <template #toolbarRight>
        <el-button
          v-auth="[`invalidPond:claimMany`]"
          type="primary"
          plain
          round
          size="small"
          :disabled="isDisabled"
          @click="requestBatchApply"
          >批量认领</el-button
        >
        <el-button
          v-auth="[`invalidPond:distributionMany`]"
          type="primary"
          plain
          round
          size="small"
          :disabled="isDisabled"
          @click="openDialog('allocationDialog', { type: 'batch' })"
          >批量分配</el-button
        >
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="tabInvalidState.tableData"
        :max-height="tabInvalidState.maxHeight"
        @select="handleSelect"
        @sort-change="handleSortChange"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
          :class-name="addMergeRowClass(item)"
          :sortable="item.flagSort ? 'custom' : false"
          :fixed="item.fixed !== 'none' ? item.fixed : false"
          :align="item.position"
        >
          <!-- 姓名 -->
          <template v-if="item.fieldName === 'guestName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button
                link
                type="primary"
                @click="
                  jumpQuery('customerDetail', {
                    guestId: row.guestId,
                    isFromCooperate: 1,
                  })
                "
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 详细需求 -->
          <template
            v-else-if="item.fieldName === 'demandDetails'"
            #default="{ row }"
          >
            <div class="child-row-wrap">
              <div
                v-for="(c, index) in row.guestInfoDetailVOList"
                :key="index"
                class="child-row"
              >
                {{ c[item.fieldName] }}
              </div>
            </div>
          </template>
          <!-- 委托时间 -->
          <template
            v-else-if="item.fieldName === 'createTimeString'"
            #default="{ row }"
          >
            <div class="child-row-wrap">
              <div
                v-for="(c, index) in row.guestInfoDetailVOList"
                :key="index"
                class="child-row"
              >
                {{ c[item.fieldName] || '-' }}
              </div>
            </div>
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="100"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.claim]"
              link
              type="primary"
              @click="handleConfirmApply(row)"
              >认领</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.distribution]"
              link
              type="primary"
              @click="
                openDialog('allocationDialog', { ...row, type: 'single' })
              "
              >分配</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 无效池分配 -->
    <AllocationInvalidDialog
      v-if="dialog['allocationDialog']"
      :id="dialog.row.guestId"
      :type="dialog.row.type"
      :ids="tabInvalidState.checkedIds"
      @close="closeDialog('allocationDialog')"
      @submit="handleSubmitAllocation"
    />
  </div>
</template>

<style lang="scss" scoped>
.child-row-wrap {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;

  .child-row {
    height: 40px;
    line-height: 40px;
  }
}

:deep(.merge-row) {
  border-right: none;
}
</style>
