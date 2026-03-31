<!--
 * @Description: 租赁交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 15:30:08
-->

<script lang="ts" setup>
import { usePage } from './hook/usePage'
import { rentPage } from '@/api/trade/rent/list/index'
import { useJump } from '@/hook'
import { useList } from '@/hook/useTable//useList'
import { PERM } from '@/directives/permission/Perm'
import { jumpTradeDetail } from '@/utils/trade'
import useEnum from '@/hook/useEnum'
const { jumpQuery } = useJump()
const listQuery = reactive({
  searchCode: {
    searchKey: '',
    value: '',
  },
  searchUser: {
    searchKey: '',
    value: '',
  },
  searchDate: {
    searchKey: '',
    min: '',
    max: '',
    queryDate: [],
  },
  searchUserList: [],
  makerDeptId: '',
  payPeriod: '',
  dealLeaseContractStatus: '',
  priceCode: null,
  priceMix: null,
  MONTH_RENT_PRICE: null,

  areaCode: null,
  areaMix: null,
  AREA_CODE: null,
})
const makerDeptIdList = ref([])

watch(
  makerDeptIdList,
  () => {
    listQuery.makerDeptId =
      unref(makerDeptIdList)[unref(makerDeptIdList)?.length - 1]
  },
  { deep: true },
)

watch(
  () => listQuery.searchUserList,
  (val) => {
    listQuery.searchUser.value = val[val.length - 1]
  },
  { deep: true },
)
const { enumMap, initEnum } = useEnum()
const {
  list,
  total,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  onReady,
  maxHeight,
} = useList(rentPage, listQuery, 'deal_lease')

const { jumpNew } = usePage()

/**
 * 处理
 *
 * @param {*} row
 * @param {*} type
 */
function handleIntervalChange(row, type) {
  switch (type) {
    // 月租区间
    case 'MONTH_RENT_PRICE':
      listQuery.priceCode = row.code
      listQuery.priceMix = { min: row.min, max: row.max }
      listQuery.MONTH_RENT_PRICE = row.code ? row.codeName : row.mixName
      break
    // 面积区间
    case 'AREA_CODE':
      listQuery.areaCode = row.code
      listQuery.areaMix = { min: row.min, max: row.max }
      listQuery.AREA_CODE = row.code ? row.codeName : row.mixName
      break
  }
}

onSearch()
initEnum()
</script>

<template>
  <div>
    <TableBox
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
          addPermName="unlimited"
          has-add
          add-name="新增"
          @add="jumpNew"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="关键信息">
              <div class="flex">
                <el-select
                  v-model="listQuery.searchCode.searchKey"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in [
                      { code: 'deal_code', label: '交易编号' },
                      { code: 'house_code', label: '房源编号' },
                      { code: 'guest_code', label: '客源编号' },
                      { code: 'owner_name', label: '房主姓名' },
                      { code: 'guest_name', label: '客源姓名' },
                      { code: 'village_name', label: '小区名称' },
                      { code: 'house_phones', label: '房主电话' },
                      { code: 'guest_phones', label: '客源电话' },
                    ]"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <el-input
                  v-model="listQuery.searchCode.value"
                  placeholder="请输入关键字"
                />
              </div>
            </QueryItem>

            <QueryItem label="用户筛选">
              <div class="flex w-full">
                <el-select
                  v-model="listQuery.searchUser.searchKey"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in [
                      { code: 'maker_user_id', label: '创建人' },
                      { code: 'share_user_id', label: '分成人' },
                    ]"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <PeopleSearch
                  v-model="listQuery.searchUserList"
                  class="w-0 flex-grow"
                />
              </div>
            </QueryItem>
            <QueryItem label="创建部门">
              <DeptSearch v-model="makerDeptIdList" placeholder="请选择" />
            </QueryItem>

            <QueryItem label="付款周期">
              <el-select
                v-model="listQuery.payPeriod"
                class="w-full"
                placeholder="不限"
              >
                <el-option
                  v-for="item in enumMap['DealLeasePayPeriodEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="租赁合同">
              <el-select
                v-model="listQuery.dealLeaseContractStatus"
                class="w-full"
                placeholder="不限"
              >
                <el-option
                  v-for="item in enumMap['ContractStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="日期筛选">
              <div class="flex w-full">
                <el-select
                  v-model="listQuery.searchDate.searchKey"
                  class="w-160px"
                  placeholder="请选择"
                >
                  <el-option
                    v-for="item in [
                      {
                        code: 'maker_date',
                        label: '创建时间',
                      },
                      {
                        code: 'lease_finish_date',
                        label: '租赁结束时间',
                      },
                      {
                        code: 'check_date',
                        label: '审核日期',
                      },
                    ]"
                    :key="item.code"
                    :label="item.label"
                    :value="item.code"
                  />
                </el-select>
                <el-date-picker
                  v-model="listQuery.searchDate.queryDate"
                  class="w-full"
                  style="width: auto; flex-grow: 1"
                  type="daterange"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </div>
            </QueryItem>

            <QueryItem label="月租金额">
              <IntervalSearch
                :placeholder="listQuery.MONTH_RENT_PRICE"
                :enums="enumMap['AppLeasePriceScreenEnum']"
                unit="万元"
                @change="handleIntervalChange($event, 'MONTH_RENT_PRICE')"
              />
            </QueryItem>
            <QueryItem label="房源面积">
              <IntervalSearch
                :placeholder="listQuery.AREA_CODE"
                :enums="enumMap['HouseNewAreaScreenEnum']"
                unit="万元"
                @change="handleIntervalChange($event, 'AREA_CODE')"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" :max-height="maxHeight">
          <el-table-column
            v-for="item in columnList.filter((e) => e.flagShow)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :min-width="item.width || 100"
          >
            <template #default="{ row }" v-if="item.fieldName === 'dealCode'">
              <el-button
                @click="jumpQuery('rentHouseTradeDetail', { id: row?.id })"
                type="primary"
                link
              >
                {{ row[item.fieldName] ?? '-' }}</el-button
              >
            </template>
            <template #default="{ row }" v-else>
              <div>
                {{ row[item.fieldName] ?? '-' }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="操作" fixed="right" width="80px">
            <template #default="{ row }">
              <el-link
                type="primary"
                @click="jumpQuery('rentHouseTradeDetail', { id: row?.id })"
                v-auth="[row.butPcPerm, PERM.see_info]"
                >查看详情</el-link
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
