<!--
 * @Description: 约看记录-租房Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 14:37:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-31 14:24:49
-->
<script setup lang="ts">
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import useBookedTabRent from '@/views/customer/source/booked/hook/useBookedTabRent'
import WriteRentTakeDialog from '@/views/customer/source/management/dialog/WriteRentTakeDialog.vue'
import RentTakeDetailDialog from '@/views/customer/source/take/dialog/RentTakeDetailDialog.vue'

const { jumpQuery } = useJump()
const { dialog, openDialog, closeDialog } = useDialog()
// 从客源详情页跳转进入此页面的参数
const props = defineProps({
  // 需求id
  demandId: {
    type: String,
    default: null,
  },
})
const {
  enumMap,
  bookedState,
  initEnums,
  columnList,
  initColumns,
  handleCurrentChange,
  handleSizeChange,
  handleSearch,
  handleReset,
  handleSelect,
  handleCancelBooked,
  handleDeleteBooked,
  requestBatchDelete,
  getList,
  setMaxHeight,
  requestColumnsChange,
} = useBookedTabRent()

const handleSubmitWriteTake = () => {
  closeDialog('writeRentTakeDialog')
  getList()
}

watch(
  () => bookedState.search.createByLists,
  (nVal) => {
    bookedState.search.createByList =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

const isEnable = computed(() => {
  return bookedState.checkedList.length === 0
})

onMounted(() => {
  bookedState.search.demandId = props.demandId || null
  initEnums()
  initColumns()
  getList()
})
</script>

<template>
  <div class="booked-tab-rent">
    <TableBox
      show-toolbar
      :total="bookedState.total"
      :current="bookedState.search.current"
      :size="bookedState.search.size"
      :columns="columnList"
      content-padding="0"
      @ready="setMaxHeight"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox :has-more="false" @search="handleSearch" @reset="handleReset">
          <template #show>
            <QueryItem label="客源">
              <el-input
                v-model="bookedState.search.guestInfo"
                placeholder="姓名和电话模糊查询"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="bookedState.search.villageName"
                placeholder="小区名称模糊搜索"
              />
            </QueryItem>
            <QueryItem label="约看经纪人">
              <PeopleSearch
                ref="peopleSearchRef"
                v-model="bookedState.search.createByLists"
                multiple
              />
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                v-model="bookedState.search.status"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['ReservationLookStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="约看时间">
              <el-date-picker
                v-model="bookedState.search.reservationTime"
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
          type="primary"
          plain
          round
          size="small"
          @click="requestBatchDelete"
          >批量删除</el-button
        >
      </template>
      <el-table
        ref="tableRef"
        border
        row-key="id"
        :data="bookedState.tableData"
        :max-height="bookedState.maxHeight"
        @select="handleSelect"
      >
        <el-table-column type="selection" width="50" />
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <!-- 客源 -->
          <template v-if="item.fieldName === 'guestName'" #default="{ row }">
            <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('customerDetail', { id: row.id })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 小区跳转租赁详情 -->
          <template
            v-else-if="item.fieldName === 'villageName'"
            #default="{ row }"
          >
            <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('rentDetail', { id: row.id })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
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
              v-auth="[row.butPcPerm, PERM.take_look_house]"
              link
              type="primary"
              @click="openDialog('writeRentTakeDialog', row)"
              >录带看</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.cancel]"
              link
              type="primary"
              @click="handleCancelBooked(row)"
              >取消</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.query_reservation_look]"
              link
              type="primary"
              @click="openDialog('rentTakeDetailDialog', row)"
              >查看带看</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="primary"
              @click="handleDeleteBooked(row)"
              >删除</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 录带看 -->
    <WriteRentTakeDialog
      v-if="dialog['writeRentTakeDialog']"
      :booked-id="dialog.row.id"
      :guest-id="dialog.row?.guestId"
      :demand-id="dialog.row?.demandId"
      :house-id="dialog.row?.houseId"
      :guest-name="dialog.row?.guestName"
      :guest-tel="dialog.row?.guestTel"
      @close="closeDialog('writeRentTakeDialog')"
      @submit="handleSubmitWriteTake"
    />

    <!-- 带看详情 -->
    <RentTakeDetailDialog
      v-if="dialog['rentTakeDetailDialog']"
      :booked-id="dialog.row?.id"
      :guest-id="dialog.row?.guestId"
      :demand-id="dialog.row?.demandId"
      :house-id="dialog.row?.houseId"
      @close="closeDialog('rentTakeDetailDialog')"
    />
  </div>
</template>

<style lang="scss" scoped>
.booked-tab-rent {
}
</style>
