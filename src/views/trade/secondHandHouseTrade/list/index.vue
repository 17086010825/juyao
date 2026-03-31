<!--
 * @Description: 二手交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-24 16:00:46
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { usePage } from './hook/usePage'
import { useJump } from '@/hook'
import { useList } from '@/hook/useTable//useList'
import { dealSecondsPage, secondHandContractPage } from '@/api/trade'
import { PERM } from '@/directives/permission/Perm'
const { jumpQuery } = useJump()
const keywordEnum = [
  { code: 'deal_code', label: '交易编号' },
  { code: 'house_code', label: '房源编号' },
  { code: 'guest_code', label: '客源编号' },
  { code: 'owner_name', label: '房主姓名' },
  { code: 'guest_name', label: '客源姓名' },
  { code: 'village_name', label: '小区名称' },
  { code: 'house_phones', label: '房主电话' },
  { code: 'guest_phones', label: '客源电话' },
]
const listQuery = reactive({
  payMethod: '',
  handleIds: '',
  handleIdsArr: [],
  makerDate: [] as any,
  keyword: '',
  makerUserId: '',
  makerUserIdList: [],
  shareUserId: '',
  shareUserIdList: [],
  agentUserId: '',
  agentUserIdList: [],
  makerDeptId: '',
  makerDeptIdList: [],
  handleCode: '',
  handleNodeCode: '',
  priceCode: null,
  areaCode: null,
  deal_code: '',
  house_code: '',
  guest_code: '',
  owner_name: '',
  guest_name: '',
  village_name: '',
  house_phones: '',
  guest_phones: '',
  maker_user: '',
  maker_dept: '',
  searchCode: {
    searchKey: '',
    value: '',
  },
})
watchEffect(() => {
  listQuery.handleIds = listQuery.handleIdsArr.join(',')
  listQuery.searchCode.searchKey = listQuery.keyword
  listQuery.searchCode.value = listQuery[listQuery.keyword]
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
} = useList(dealSecondsPage, listQuery, 'deal_second')

const {
  paymentEnum,
  dealConfigNodesEnum,
  officeSituationEnum,
  paymentStatusEnum,
  jumpNew,
  enumMap,
} = usePage()

// to newPage
function toEdit(row) {
  useJump().jumpQuery('tradeSecondHandHouseContractNew', {
    pageType: 'edit',
    contractId: row.id,
  })
}
onSearch()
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
      @columnsChange="requestColumnsChange"
      @refreshChange="initColumns"
    >
      <template #header>
        <QueryBox
          has-add
          add-name="新增"
          addPermName="unlimited"
          @add="jumpNew"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="关键信息">
              <InputBox
                :formData="listQuery"
                placeholder="请输入关键字"
                chooseKey="keyword"
                :keyOptions="keywordEnum"
                :isCompose="true"
              />
            </QueryItem>

            <QueryItem label="付款方式">
              <el-select
                class="w-full"
                v-model="listQuery.payMethod"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['PayTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="办件情况">
              <InputBox
                :collapse-tags="true"
                collapse-tags-tooltip
                :multiple="true"
                :formData="listQuery"
                idKey="handleIdsArr"
                :options="officeSituationEnum ?? []"
                type="select"
              />
            </QueryItem>

            <QueryItem label="交易状态">
              <InputBox
                :formData="listQuery"
                idKey="dealStatus"
                :options="enumMap['DealStateTypeEnum'] ?? []"
                type="select"
              />
            </QueryItem>

            <QueryItem label="创建时间">
              <el-date-picker
                v-model="listQuery.makerDate"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                type="daterange"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="创建人">
              <InputBox
                :formData="listQuery"
                idKey="makerUserId"
                type="peopleSearch"
              />
            </QueryItem>
            <QueryItem label="所属部门">
              <InputBox
                :formData="listQuery"
                idKey="makerDeptId"
                type="deptSearch"
              />
            </QueryItem>
            <QueryItem label="分成人">
              <InputBox
                :formData="listQuery"
                idKey="shareUserId"
                type="peopleSearch"
              />
            </QueryItem>
            <QueryItem label="代办人">
              <InputBox
                :formData="listQuery"
                idKey="agentUserId"
                type="peopleSearch"
              />
            </QueryItem>
            <QueryItem label="成交价格">
              <InputBox
                :formData="listQuery"
                idKey="areaCode"
                type="select"
                :options="enumMap['HouseNewAreaScreenEnum']"
              />
            </QueryItem>
            <QueryItem label="成交面积">
              <InputBox
                :formData="listQuery"
                idKey="priceCode"
                type="select"
                :options="enumMap['HouseNewTotalPriceScreenEnum']"
              />
            </QueryItem>
            <QueryItem label="办件进度">
              <InputBox
                :formData="listQuery"
                idKey="handleCode"
                :options="enumMap['DealHandleStatusEnum']"
                type="select"
              />
            </QueryItem>
            <QueryItem label="完成节点">
              <InputBox
                :formData="listQuery"
                idKey="handleNodeCode"
                :options="dealConfigNodesEnum ?? []"
                type="select"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <el-table :data="list" row-key="id" :max-height="maxHeight">
        <el-table-column
          v-for="item in columnList.filter((e) => e.flagShow)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template #default="{ row }" v-if="item.fieldName === 'dealCode'">
            <el-button
              type="primary"
              link
              @click="jumpQuery('tradeSecondHandHouseDetail', { id: row?.id })"
            >
              {{ row[item.fieldName] ?? '-' }}</el-button
            >
          </template>
          <template
            #default="{ row }"
            v-else-if="item.fieldName === 'dealStatus'"
          >
            <!-- <DotStatus
              :options="{ 1: 'wait', 2: 'complete', 3: 'fail' }"
              :status="row.dealStatus"
            > -->
            {{ row.dealStatusName }}
            <!-- </DotStatus> -->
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
              v-auth="[row.butPcPerm, PERM.see_info]"
              type="primary"
              @click="jumpQuery('tradeSecondHandHouseDetail', { id: row?.id })"
              >查看详情</el-link
            >
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>
