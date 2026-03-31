<!--
 * @Description: 垫佣
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 10:23:14
-->

<script lang="ts" setup>
import { useList } from '@/hook/useTable/useList'
import { reactive } from 'vue'
import { vouchersBooksAdvancePageData } from '@/api/finance/list'
import { jumpTradeDetail } from '@/utils/trade'
const listQuery = reactive({
  dealCode: '',
  searchDate: {
    queryDate: [],
    searchKey: 'maker_date',
    min: '',
    max: '',
  },
  villageName: '',
  makerUserId: '',
  makerDeptId: '',
  guestName: '',
  tungName: '',
  unitName: '',
  houseName: '',
})
const makerUserIdList = ref([])

watch(
  makerUserIdList,
  () => {
    listQuery.makerUserId =
      unref(makerUserIdList)[unref(makerUserIdList)?.length - 1]
  },
  { deep: true },
)

const makerDeptIdList = ref([])

watch(
  makerDeptIdList,
  () => {
    listQuery.makerDeptId =
      unref(makerDeptIdList)[unref(makerDeptIdList)?.length - 1]
  },
  { deep: true },
)

const { total, list, pageQuery, onSearch, onReset, currentChange, sizeChange } =
  useList(vouchersBooksAdvancePageData, listQuery)

onSearch()
</script>
<template>
  <div>
    <TableBox
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @current-change="currentChange"
      @size-change="sizeChange"
      :show-setting="false"
    >
      <template #header>
        <QueryBox @reset="onReset" :has-more="false" @search="onSearch">
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                placeholder="请填写交易编号"
              />
            </QueryItem>

            <QueryItem label="创建日期">
              <el-date-picker
                v-model="listQuery.searchDate.queryDate"
                type="daterange"
                placeholder="请输入"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>

            <QueryItem label="小区名称">
              <el-input
                v-model="listQuery.villageName"
                placeholder="请填写小区名称"
              />
            </QueryItem>

            <QueryItem label="创建人">
              <PeopleSearch
                v-model="makerUserIdList"
                placeholder="请选择创建人"
              />
            </QueryItem>

            <QueryItem label="创建人部门">
              <DeptSearch
                v-model="makerDeptIdList"
                placeholder="请选择创建人门店"
              />
            </QueryItem>

            <QueryItem label="客户姓名">
              <el-input
                v-model="listQuery.guestName"
                placeholder="请填写客户姓名"
              />
            </QueryItem>
            <QueryItem label="座栋信息">
              <el-input v-model="listQuery.tungName" placeholder="栋" />
              <el-input v-model="listQuery.unitName" placeholder="单元" />
              <el-input v-model="listQuery.houseName" placeholder="房号" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column min-width="160px" prop="dealCode" label="交易编号">
            <template #default="{ row }">
              <el-button @click="jumpTradeDetail(row)" type="primary" link>
                {{ row.dealCode }}</el-button
              >
            </template>
          </el-table-column>
          <el-table-column
            min-width="160px"
            prop="dealMakerDate"
            fixed
            label="交易创建日期"
          />
          <el-table-column
            min-width="160px"
            prop="platformName"
            label="平台信息"
          />
          <el-table-column
            min-width="140px"
            prop="makerUserName"
            label="创建人"
          />
          <el-table-column
            show-overflow-tooltip
            min-width="160px"
            prop="makerDeptName"
            label="创建部门"
          />
          <el-table-column
            min-width="140px"
            prop="villageName"
            label="小区名称"
          />
          <el-table-column min-width="140px" prop="tungName" label="栋" />
          <el-table-column min-width="140px" prop="unitName" label="单元" />
          <el-table-column min-width="140px" prop="houseName" label="房号" />
          <el-table-column
            min-width="140px"
            prop="guestName"
            label="客户姓名"
          />
          <el-table-column
            min-width="140px"
            prop="advanceTotalPrice"
            label="垫佣总金额（元）"
          />
          <el-table-column
            min-width="140px"
            prop="advancePaymentRate"
            label="垫佣利率（%）"
          />
          <el-table-column
            min-width="140px"
            prop="advanceTotalCost"
            label="垫佣总费用（元）"
          />
          <el-table-column
            min-width="140px"
            prop="advanceCompanyPrice"
            label="公司垫佣金额（元）"
          />
          <el-table-column
            min-width="140px"
            prop="advanceCompanyCost"
            label="公司垫佣费用（元）"
          />
          <el-table-column
            min-width="140px"
            prop="advanceStorePrice"
            label="门店垫佣金额（元）"
          />
          <el-table-column
            min-width="140px"
            prop="advanceStoreCost"
            label="门店垫佣费用（元）"
          />
          <el-table-column
            min-width="140px"
            prop="createByName"
            label="申请人"
          />
          <el-table-column
            min-width="140px"
            show-overflow-tooltip
            prop="makerDeptName"
            label="申请人部门"
          />
          <el-table-column
            min-width="160px"
            prop="createTime"
            label="申请时间"
          />
          <el-table-column
            min-width="140px"
            prop="checkStatusName"
            label="状态"
          />
        </el-table>
      </template>
    </TableBox>
    共{{ list.length }}份垫佣申请，申请垫佣金额共计：11元，垫佣费用共计：3元
  </div>
</template>

<style lang="scss" scoped></style>
