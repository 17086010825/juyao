<!--
 * @Description:Tab 淘宝池
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-09 17:08:01
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-30 16:08:52
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useTabTao from '@/views/customer/source/management/hook/useTabTao'
import AllocationTaoBaoDialog from '@/views/customer/source/management/dialog/AllocationTaoBaoDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  initEnums,
  columnList,
  tabTaoState,
  setMaxHeight,
  initColumns,
  handleSelect,
  handleTaoBaoConfirm,
  requestBatchTaoBao,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
  getList,
  requestColumnsChange,
  addMergeRowClass,
  handleSortChange,
} = useTabTao()

const isDisabled = computed(() => {
  return tabTaoState.checkedIds?.length === 0
})

const handleSubmitAllocation = () => {
  closeDialog('allocationTaoBaoDialog')
  getList()
}

watch(
  () => tabTaoState.search.firstBrokerIds,
  (nVal) => {
    tabTaoState.search.firstBrokerId =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

const handleTaoChange = (row) => {
  tabTaoState.search.isPrivate = row.isPrivate || 0
  tabTaoState.search.deptId = row.id
}

const init = async () => {
  await initColumns()
  await initEnums()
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
      :total="tabTaoState.total"
      :current="tabTaoState.search.current"
      :size="tabTaoState.search.size"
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
                v-model.trim="tabTaoState.search.guestInfo"
                placeholder="客户姓名、联系方式、客源编号"
              />
            </QueryItem>
            <QueryItem label="需求类型">
              <el-select
                v-model="tabTaoState.search.demandType"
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
                v-model="tabTaoState.search.firstBrokerIds"
                multiple
              />
            </QueryItem>
            <QueryItem label="掉落原因">
              <el-select
                v-model="tabTaoState.search.inPondTaobaoType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['InPondTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="淘宝池级别">
              <TaoBaoSearch
                v-model="tabTaoState.search.deptIds"
                :check-strictly="true"
                @change="handleTaoChange"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="进池时间">
              <el-date-picker
                v-model="tabTaoState.search.inPondTime"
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
          v-auth="[`taobaoPond:taobaoMany`]"
          type="primary"
          plain
          round
          size="small"
          :disabled="isDisabled"
          @click="requestBatchTaoBao"
          >批量淘宝</el-button
        >
        <el-button
          v-auth="[`taobaoPond:distributionMany`]"
          type="primary"
          plain
          round
          size="small"
          :disabled="isDisabled"
          @click="openDialog('allocationTaoBaoDialog', { type: 'batch' })"
          >批量分配</el-button
        >
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="tabTaoState.tableData"
        :max-height="tabTaoState.maxHeight"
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
          <!-- 客户意愿 -->
          <template
            v-else-if="item.fieldName === 'demandLevel'"
            #default="{ row }"
          >
            <div class="child-row-wrap">
              <div
                v-for="(c, index) in row.guestInfoDetailVOList"
                :key="index"
                class="child-row"
              >
                <el-rate
                  :model-value="c[item.fieldName]"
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
            v-else-if="item.fieldName === 'createTime'"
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
          <!-- 沟通阶段 -->
          <template
            v-else-if="item.fieldName === 'followStageTypeName'"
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
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="120"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.taobao]"
              link
              type="primary"
              @click="handleTaoBaoConfirm(row)"
              >淘宝</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.distribution]"
              link
              type="primary"
              @click="
                openDialog('allocationTaoBaoDialog', { ...row, type: 'single' })
              "
              >分配</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 淘宝池分配 -->
    <AllocationTaoBaoDialog
      v-if="dialog['allocationTaoBaoDialog']"
      :id="dialog.row.guestId"
      :type="dialog.row.type"
      :ids="tabTaoState.checkedIds"
      @close="closeDialog('allocationTaoBaoDialog')"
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
