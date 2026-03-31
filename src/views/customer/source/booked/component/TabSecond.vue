<!--
 * @Description: 约看记录-买二手Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 14:36:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 08:34:17
-->
<script setup lang="ts">
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
import useBookedTabSecond from '@/views/customer/source/booked/hook/useBookedTabSecond'
import WriteSecondTakeDialog from '@/views/customer/source/management/dialog/WriteSecondTakeDialog.vue'
import SecondTakeDetailDialog from '@/views/customer/source/take/dialog/SecondTakeDetailDialog.vue'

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
  initColumns,
  columnList,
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
  handleSortChange,
} = useBookedTabSecond()

const handleSubmitWriteTake = () => {
  closeDialog('writeSecondTakeDialog')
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
                <el-option label="待带看" :value="0" />
                <el-option label="已带看" :value="1" />
                <el-option label="取消" :value="2" />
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
          :disabled="isEnable"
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
        @sort-change="handleSortChange"
      >
        <el-table-column type="selection" width="50" />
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
                @click="jumpQuery('customerDetail', { guestId: row.guestId })"
                >{{ row[item.fieldName] }}</el-button
              >
            </template>
            <template v-else>{{ row[item.fieldName] }}</template>
          </template>
          <!-- 小区：跳转二手详情 -->
          <template
            v-else-if="item.fieldName === 'villageName'"
            #default="{ row }"
          >
            <template v-if="row.butPcPerm?.includes(PERM.link_house_detail)">
              <el-button
                link
                type="primary"
                @click="jumpQuery('secondHandDetail', { id: row.houseId })"
              >
                <span class="house-title">{{ row[item.fieldName] }}</span>
              </el-button>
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
              @click="openDialog('writeSecondTakeDialog', row)"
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
              @click="openDialog('secondTakeDetailDialog', row)"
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
    <WriteSecondTakeDialog
      v-if="dialog['writeSecondTakeDialog']"
      :booked-id="dialog.row.id"
      :guest-id="dialog.row.guestId"
      :demand-id="dialog.row.demandId"
      :house-id="dialog.row.houseId"
      :guest-tel="dialog.row.guestTel"
      :guest-name="dialog.row.guestName"
      @close="closeDialog('writeSecondTakeDialog')"
      @submit="handleSubmitWriteTake"
    />

    <!-- 带看详情 -->
    <SecondTakeDetailDialog
      v-if="dialog['secondTakeDetailDialog']"
      :booked-id="dialog.row.id"
      :guest-id="dialog.row.guestId"
      :demand-id="dialog.row.guestId"
      :house-id="dialog.row.houseId"
      @close="closeDialog('secondTakeDetailDialog')"
    />
  </div>
</template>

<style lang="scss" scoped>
.booked-tab-rent {
}
</style>
