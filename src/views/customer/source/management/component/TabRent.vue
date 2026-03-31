<!--
 * @Description: 租房Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 09:20:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 10:08:33
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useColor from '@/hook/useColor'
import useDialog from '@/hook/useDialog'
import useTabRent from '@/views/customer/source/management/hook/useTabRent'
import PartnerDialog from '@/views/customer/source/management/dialog/PartnerDialog.vue'
import TransferCustomerDialog from '@/views/customer/source/management/dialog/TransferCustomerDialog.vue'

const { jumpQuery } = useJump()
const { getColor, getName } = useColor()
const { dialog, openDialog, closeDialog } = useDialog()
const {
  enumMap,
  initEnums,
  columnList,
  tabRentState,
  setMaxHeight,
  initColumns,
  getList,
  requestColumnsChange,
  handleSearch,
  handleReset,
  handleSelect,
  handleCurrentChange,
  handleSizeChange,
  handleIntervalChange,
  addMergeRowClass,
  handleSortChange,
  handleSelectAll,
  handleBatchTransfer,
} = useTabRent()

watch(
  () => tabRentState.search.createByLists,
  (nVal) => {
    tabRentState.search.createByList =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

const handleSubmitTransferDialog = () => {
  closeDialog('transferCustomerDialog')
  tabRentState.checkedList = []
  getList()
}

const handlePartnerDialogSubmit = () => {
  closeDialog('partnerDialog')
  getList()
}

const init = () => {
  initEnums()
  initColumns()
  getList()
}

init()

defineExpose({
  refresh: getList,
})
</script>

<template>
  <TableBox
    :total="tabRentState.total"
    :current="tabRentState.search.current"
    :size="tabRentState.search.size"
    :columns="columnList"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
    @columnsChange="requestColumnsChange"
    @refreshColumn="initColumns"
  >
    <template #header>
      <QueryBox
        :has-add="true"
        add-name="批量转移"
        add-perm-name="guestInfos:transfer"
        @add="handleBatchTransfer(openDialog, { type: 'batch' })"
        @search="handleSearch"
        @reset="handleReset"
      >
        <template #show>
          <QueryItem label="客户意愿">
            <el-select
              v-model="tabRentState.search.demandLevelList"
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
          <QueryItem label="标签">
            <el-select
              v-model="tabRentState.search.demandLabelList"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['GuestLabelEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="维护情况">
            <el-select
              v-model="tabRentState.search.maintainDays"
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
          <QueryItem label="客源信息">
            <el-input
              v-model.trim="tabRentState.search.guestInfo"
              placeholder="客户姓名、联系方式、客源编号"
            />
          </QueryItem>
          <QueryItem label="维护人">
            <PeopleSearch
              ref="peopleSearchRef"
              v-model="tabRentState.search.createByLists"
              multiple
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="心里价位">
            <IntervalSearch
              :placeholder="tabRentState.search.XLJW"
              :enums="enumMap['AppLeasePriceScreenEnum']"
              unit="万元"
              @change="handleIntervalChange($event, 'XLJW')"
            />
          </QueryItem>
          <QueryItem label="建筑面积">
            <IntervalSearch
              :placeholder="tabRentState.search.JZMJ"
              :enums="enumMap['HouseNewAreaScreenEnum']"
              unit="㎡"
              @change="handleIntervalChange($event, 'JZMJ')"
            />
          </QueryItem>
          <QueryItem label="意向居室">
            <el-select
              v-model="tabRentState.search.roomList"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['AppHouseNewsLayoutEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="最近带看">
            <el-date-picker
              v-model="tabRentState.search.lookTimeList"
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

          <QueryItem label="委托时间">
            <el-date-picker
              v-model="tabRentState.search.createTimeList"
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
      :data="tabRentState.tableData"
      :max-height="tabRentState.maxHeight"
      @select="handleSelect"
      @sort-change="handleSortChange"
      @select-all="handleSelectAll"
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
          <template v-if="row.butPcPerm.includes(PERM.guest_detail)">
            <el-button
              link
              type="primary"
              @click="jumpQuery('customerDetail', { guestId: row.id })"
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
              v-for="(c, index) in row.detailList"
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
        <!-- 客源分 -->
        <template
          v-else-if="item.fieldName === 'demandScore'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
              :key="index"
              class="child-row"
            >
              {{ c[item.fieldName] }}
            </div>
          </div>
        </template>
        <!-- 标签 1:连环单 2：合作 3： 合作 4：即将逾期 5：带看 -->
        <template
          v-else-if="item.fieldName === 'demandLabel'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
              :key="index"
              class="child-row label-wrap"
            >
              <div
                v-for="label in c[item.fieldName]?.filter((v) => v !== 0)"
                :key="label"
                :class="getColor('customerDemandLabel', label)"
              >
                {{ getName('customerDemandLabel', label) }}
              </div>
            </div>
          </div>
        </template>
        <!-- 委托时间 -->
        <template
          v-else-if="item.fieldName === 'entrustTime'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
              :key="index"
              class="child-row"
            >
              {{ c[item.fieldName] }}
            </div>
          </div>
        </template>
        <!-- 维护情况 -->
        <template
          v-else-if="item.fieldName === 'maintainDays'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
              :key="index"
              class="child-row"
            >
              {{ c[item.fieldName] }}天未维护
            </div>
          </div>
        </template>
        <!-- 最近带看时间 -->
        <template v-else-if="item.fieldName === 'lookTime'" #default="{ row }">
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
              :key="index"
              class="child-row"
            >
              {{ c[item.fieldName] || '-' }}
            </div>
          </div>
        </template>
        <!-- 详细需求 -->
        <template
          v-else-if="item.fieldName === 'guestInfoDetail'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.detailList"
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
        min-width="150"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.initiate_cooperation]"
            link
            type="primary"
            @click="openDialog('partnerDialog', row)"
            >发起合作</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.transfer]"
            link
            type="primary"
            @click="
              openDialog('transferCustomerDialog', { ...row, type: 'single' })
            "
            >转移</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 转移客源 -->
    <TransferCustomerDialog
      v-if="dialog['transferCustomerDialog']"
      :type="dialog.row.type"
      :guest-ids="
        dialog.row.type === 'single'
          ? [dialog.row.id]
          : tabRentState.checkedList
      "
      @close="closeDialog('transferCustomerDialog')"
      @submit="handleSubmitTransferDialog"
    />

    <!-- 发起合作 -->
    <PartnerDialog
      v-if="dialog['partnerDialog']"
      type="add"
      :guest-id="dialog.row.id"
      @close="closeDialog('partnerDialog')"
      @submit="handlePartnerDialogSubmit"
    />
  </TableBox>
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

  .label-wrap {
    display: flex;
    align-items: center;
    gap: 10px;
    line-height: 20px;
  }
}

:deep(.merge-row) {
  border-right: none;
}
</style>
