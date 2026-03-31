<!--
 * @Description: 限时闪卖交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-29 15:28:20
-->

<script lang="ts" setup>
import { tradeLimitPage } from '@/api/trade/limit/index'
import { useJump } from '@/hook'
import { useList } from '@/hook/useTable/useList'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
const { jumpQuery } = useJump()
const listQuery = reactive({
  dealCode: '',
  nameVillage: '',
  createStartDate: '',
  createEndDate: '',
  peopleType: '',
  peopleUserId: '',
  createDeptId: '',
  createDeptIdList: [],
  buildAreaSectionVO: {
    min: '',
    max: '',
  },
  peopleUserIdList: [],
  contactName: '',
  dealPriceSectionVO: {
    min: '',
    max: '',
  },
  createDate: [] as any,
})

watchEffect(() => {
  listQuery.createStartDate = listQuery.createDate[0] ?? ''
  listQuery.createEndDate = listQuery.createDate[1] ?? ''
  listQuery.peopleUserId =
    listQuery.peopleUserIdList[listQuery.peopleUserIdList.length - 1]
  listQuery.createDeptId =
    listQuery.createDeptIdList[listQuery.createDeptIdList.length - 1]
})
const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  onReady,
  maxHeight,
} = useList(tradeLimitPage, listQuery)

// to newPage
function jumpTradeCreate() {
  useJump().jumpQuery('LimitTimeTradeCreate', {})
}
onSearch()
initEnum()
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :total="total"
      :columns="columnList"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @ready="onReady"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="unlimited"
          add-name="新增"
          @add="jumpTradeCreate"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                class="w-full"
                placeholder="请输入交易编号"
              />
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.nameVillage"
                placeholder="请输入小区名称"
              />
            </QueryItem>
            <QueryItem label="成交金额">
              <div class="flex gap-10px items-center">
                <el-input
                  v-model="listQuery.dealPriceSectionVO.min"
                  placeholder="最低售价"
                  v-number="2"
                  style="flex-grow: 1"
                />
                -
                <el-input
                  v-model="listQuery.dealPriceSectionVO.max"
                  v-number="2"
                  placeholder="最高售价"
                  style="flex-grow: 1"
                />
              </div>
            </QueryItem>
            <QueryItem label="创建日期">
              <el-date-picker
                v-model="listQuery.createDate"
                class="w-full"
                type="daterange"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
              />
            </QueryItem>
            <QueryItem label="人员筛选">
              <div class="flex w-full">
                <el-select
                  v-model="listQuery.peopleType"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in enumMap['LimitFlashPeopleEnum']"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <PeopleSearch
                  v-model="listQuery.peopleUserIdList"
                  @update:modelValue="
                    (data) => (listQuery.peopleUserIdList = data)
                  "
                  class="w-0 flex-grow"
                  placeholder="请选择"
                />
              </div>
            </QueryItem>
            <QueryItem label="创建部门">
              <DeptSearch
                v-model="listQuery.createDeptIdList"
                @update:modelValue="
                  (data) => (listQuery.createDeptIdList = data)
                "
                class="w-0 flex-grow"
                placeholder="请选择"
              />
            </QueryItem>
            <QueryItem label="建筑面积">
              <div class="flex gap-10px items-center">
                <el-input
                  v-model="listQuery.buildAreaSectionVO.min"
                  placeholder="最小面积"
                  v-number="12"
                  style="flex-grow: 1"
                />
                -
                <el-input
                  v-model="listQuery.buildAreaSectionVO.max"
                  v-number="2"
                  placeholder="最大面积"
                  style="flex-grow: 1"
                />
              </div>
            </QueryItem>
            <QueryItem label="业主姓名">
              <el-input
                v-model="listQuery.contactName"
                placeholder="请输入业主姓名"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" :max-height="maxHeight">
          <el-table-column prop="dealCode" label="交易编号" min-width="160px">
            <template #default="{ row }">
              <el-link
                type="primary"
                @click="jumpQuery('limitTimeTradeDetail', { id: row.id })"
                >{{ row.dealCode }}</el-link
              >
            </template>
          </el-table-column>
          <el-table-column
            prop="dealStateName"
            label="状态"
            min-width="120px"
          />
          <el-table-column
            prop="createTime"
            label="创建时间"
            min-width="160px"
          />
          <el-table-column
            prop="villageName"
            label="小区名称"
            min-width="160px"
          />
          <el-table-column prop="floorName" label="楼层" min-width="120px" />
          <el-table-column
            prop="buildArea"
            label="建筑面积（m²）"
            min-width="160px"
          />
          <el-table-column
            prop="contactName"
            label="业主姓名"
            min-width="120px"
          />
          <el-table-column
            prop="dealPrice"
            label="成交金额（万元）"
            min-width="160px"
          />
          <el-table-column
            prop="sellStartDate"
            label="销售日期-起"
            min-width="160px"
          />
          <el-table-column
            prop="sellEndDate"
            label="销售日期-止"
            min-width="160px"
          />
          <el-table-column
            prop="businessUserName"
            label="业务人员"
            min-width="120px"
          />
          <el-table-column
            prop="createByName"
            label="创建人"
            min-width="120px"
          />
          <el-table-column
            show-overflow-tooltip
            prop="createDeptName"
            label="创建部门"
            min-width="200px"
          />
          <el-table-column
            prop="purposeName"
            label="房屋用途"
            min-width="120px"
          />
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
