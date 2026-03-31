<!--
 * @Description: 合作客-我接受的
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 08:50:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 09:45:59
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import useTabAccepted from '@/views/customer/cooperate/hook/useTabAccepted'
import CooperateDetailDialog from '@/views/customer/cooperate/dialog/CooperateDetailDialog.vue'

const emits = defineEmits(['close', 'submit'])
const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  columnList,
  acceptedState,
  setMaxHeight,
  initColumns,
  initEnums,
  getList,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  requestColumnsChange,
  handleSortChange,
} = useTabAccepted()

const init = () => {
  initEnums()
  initColumns()
  getList()
}

init()

watch(
  () => acceptedState.search.publisherBrokerIds,
  (nVal) => {
    acceptedState.search.publisherBrokerId =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)
</script>

<template>
  <div>
    <TableBox
      :total="acceptedState.total"
      :current="acceptedState.search.current"
      :size="acceptedState.search.size"
      :columns="columnList"
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox :has-more="true" @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="客源">
              <el-input
                v-model="acceptedState.search.guestInfo"
                placeholder="客源名称会电号模糊搜索"
              />
            </QueryItem>
            <QueryItem label="客户意愿">
              <el-select
                v-model="acceptedState.search.demandLevel"
                multiple
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['DemandLevelEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="需求类型">
              <el-select
                v-model="acceptedState.search.demandType"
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
            <QueryItem label="发起人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="acceptedState.search.publisherBrokerIds"
                multiple
              />
            </QueryItem>
            <QueryItem label="维护情况">
              <el-select
                v-model="acceptedState.search.maintenance"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['MaintenanceEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="接受时间">
              <el-date-picker
                v-model="acceptedState.search.receiverTime"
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
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="acceptedState.tableData"
        :max-height="acceptedState.maxHeight"
        @sort-change="handleSortChange"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
          :sortable="item.flagSort ? 'custom' : false"
          :fixed="item.fixed !== 'none' ? item.fixed : false"
          :align="item.position"
        >
          <!-- 客源 -->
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
          <!-- 意愿 -->
          <template
            v-else-if="item.fieldName === 'demandLevel'"
            #default="{ row }"
          >
            <div class="child-row-wrap">
              <div
                v-for="(c, index) in row.details"
                :key="index"
                class="child-row"
              >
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
          <!-- 详细需求 -->
          <template v-else-if="item.fieldName === 'details'" #default="{ row }">
            <div class="child-row-wrap">
              <div
                v-for="(c, index) in row.details"
                :key="index"
                class="child-row"
              >
                <span>{{ c[`togetherDetails`] }}</span>
              </div>
            </div>
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="150"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.list_detail]"
              link
              type="primary"
              @click="openDialog('cooperateDetailDialog', row)"
              >合作详情</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 查看合作详情 -->
    <CooperateDetailDialog
      v-if="dialog['cooperateDetailDialog']"
      type="accepted"
      :cooperate-id="dialog.row.id"
      @close="closeDialog('cooperateDetailDialog')"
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
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    line-height: 40px;
  }
}
</style>
