<!--
 * @Description: 新房交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 09:11:25
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { newTradePage } from '@/api/trade/newHouse/list/index'
import { useJump } from '@/hook'
import { useList } from '@/hook/useTable//useList'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const { jumpQuery } = useJump()
const formData = reactive({
  sort: '',
  dealCode: '',
  appReqInfos: '',
  villageName: '',
  tungNo: '',
  houseNo: '',
  tungUnit: '',
  depositUserName: '',
  areaCode: '',
  areaMix: {
    min: '',
    max: '',
  },
  priceCode: '',
  priceMix: {
    min: '',
    max: '',
  },
  paymentMethod: '',
  dealStatus: '',
  saleStatus: '',
  makerDates: [] as any,
  makerUserId: '',
  makerUserIdList: '',
  makerDeptId: '',
  makerDeptIdList: '',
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
  requestColumnsChange,
  initColumns,
} = useList(newTradePage, formData, 'deal_news')

onSearch()
initEnum()
</script>
<template>
  <div>
    <TableBox
      showSetting
      :total="total"
      :columns="columnList"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @ready="onReady"
      @current-change="currentChange"
      @size-change="sizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="formData.dealCode"
                placeholder="请填写交易编号"
              />
            </QueryItem>
            <QueryItem label="付款方式">
              <el-select
                v-model="formData.paymentMethod"
                placeholder="请选择付款方式"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['pay_mode_second']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="小区名称">
              <el-input
                v-model="formData.villageName"
                placeholder="请填写小区名称"
              />
            </QueryItem>
            <QueryItem label="成交金额">
              <el-input
                v-model="formData.priceMix.min"
                placeholder="最低售价"
              />
              <div>-</div>
              <el-input
                v-model="formData.priceMix.max"
                placeholder="最高售价"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="座栋信息">
              <el-input v-model="formData.tungNo" placeholder="栋" />
              <el-input v-model="formData.tungUnit" placeholder="单元" />
              <el-input v-model="formData.houseNo" placeholder="房号" />
            </QueryItem>
            <QueryItem label="创建日期">
              <el-date-picker
                v-model="formData.makerDates"
                type="daterange"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
              />
            </QueryItem>
            <QueryItem label="创建人">
              <PeopleSearch
                v-model="formData.makerUserIdList"
                placeholder="请选择创建人"
                @update:model-value="
                  (values) => (formData.makerUserId = values[values.length - 1])
                "
              />
            </QueryItem>
            <QueryItem label="创建部门">
              <DeptSearch
                v-model="formData.makerDeptIdList"
                placeholder="请选择创建部门"
                @update:model-value="
                  (values) => (formData.makerDeptId = values[values.length - 1])
                "
              />
            </QueryItem>
            <QueryItem label="建筑面积">
              <el-input
                v-model="formData.areaMix.min"
                placeholder="最小面积"
              />-
              <el-input v-model="formData.areaMix.max" placeholder="最大面积" />
            </QueryItem>
            <QueryItem label="认购人">
              <el-input
                v-model="formData.depositUserName"
                placeholder="请填写认购人"
              />
            </QueryItem>
            <QueryItem label="报备人">
              <el-input
                v-model="formData.depositUserName"
                placeholder="请填写报备人"
              />
            </QueryItem>
            <QueryItem label="交易状态">
              <el-select
                v-model="formData.dealStatus"
                placeholder="请选择交易状态"
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['DealNewsStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="成销状态">
              <el-select
                v-model="formData.saleStatus"
                class="w-full"
                placeholder="请选择成销状态"
              >
                <el-option
                  v-for="item in enumMap['AdvanceStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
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
            <template #default="{ row }">
              <template v-if="item.fieldName === 'dealCode'">
                <el-button
                  @click="
                    jumpQuery('newHouseCompanyTradeDetail', { id: row.id })
                  "
                  link
                  type="primary"
                >
                  {{ row[item.fieldName] ?? '-' }}</el-button
                >
              </template>
              <template v-else>
                {{ row[item.fieldName] ?? '-' }}
              </template>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
