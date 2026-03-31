,

<!--
 * @Description: 投资收款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-14 15:43:55
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { useList } from '@/hook/useTable/useList'
import useDialog from '@/hook/useDialog'
import SeeDetail from './components/seeDetail/SeeDetail.vue'
import { vouchersBooksInvestPageData } from '@/api/finance/list'
import useEnum from '@/hook/useEnum'
import { jumpTradeDetail } from '@/utils/trade'
const { openDialog, closeDialog, dialog } = useDialog()

const { enumMap, initEnum } = useEnum()

const listQuery = reactive({
  codeType: '',
  code: '',
  voucherWater: '',
  accountStatus: '',
  projectType: '',
  projectUserId: '',
  projectUserIdLit: [],
  makerDeptId: '',
  makerDeptIdList: [],
  collectPayMethod: '',
  dateType: '',
  dateSection: {
    startTime: '',
    endTime: '',
  },
  queryDate: ['', ''],
})

watch(
  () => listQuery.queryDate,
  () => {
    listQuery.dateSection.startTime = listQuery.queryDate[0]
    listQuery.dateSection.endTime = listQuery.queryDate[1]
  },
  { deep: true },
)

const {
  total,
  list,
  pageQuery,
  onSearch,
  onReset,
  currentChange,
  sizeChange,
  columnList,
  requestColumnsChange,
  initTableColumns,
} = useList(vouchersBooksInvestPageData, listQuery, 'invest_collection_voucher')

function onSee(row) {
  openDialog('see', row)
}
~(async () => {
  onSearch()
  initEnum()
})()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :total="total"
      :current="pageQuery.current"
      :size="pageQuery.size"
      @refresh-column="initTableColumns"
      @columns-change="requestColumnsChange"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @reset="onReset" @search="onSearch">
          <template #show>
            <QueryItem label="编号">
              <el-select v-model="listQuery.codeType" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['LimitFlashCodeTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <el-input v-model="listQuery.code" placeholder="请填写编号" />
            </QueryItem>

            <QueryItem label="流水号">
              <InputBox
                placeholder="请输入流水号"
                :formData="listQuery"
                idKey="voucherWater"
              />
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                class="w-full"
                v-model="listQuery.accountStatus"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['LFVoucherAccountStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="人员筛选">
              <el-select v-model="listQuery.projectType" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['LimitFlashProjectTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <InputBox
                :formData="listQuery"
                type="peopleSearch"
                idKey="projectUserId"
              />
            </QueryItem>
            <QueryItem label="所属部门">
              <InputBox
                :formData="listQuery"
                type="deptSearch"
                idKey="makerDeptId"
              />
            </QueryItem>
            <QueryItem label="结算方式">
              <InputBox
                idKey="collectPayMethod"
                :formData="listQuery"
                placeholder="请选择结算方式"
                type="select"
                :options="enumMap['LimitFlashInvestAccountsTypeEnum']"
              />
            </QueryItem>
            <QueryItem label="日期类型">
              <el-select v-model="listQuery.dateType" placeholder="请选择">
                <el-option
                  v-for="item in enumMap['LimitFlashDateTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
              <el-date-picker
                v-model="listQuery.queryDate"
                placeholder="日期选择"
                type="daterange"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" max-height="600px">
          <el-table-column
            v-for="item in columnList.filter((e) => e.flagShow)"
            :key="item.fieldName"
            :prop="item.fieldName"
            :min-width="item.width"
            :label="item.fieldValue"
          >
            <template v-if="item.fieldName === 'dealCode'" #default="{ row }">
              <el-link v-if="true" type="primary" @click="jumpTradeDetail(row)">
                {{ row.dealCode }}</el-link
              >
              <div v-else>{{ row.dealCode }}</div>
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            fixed="right"
            min-width="100"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button link type="primary" @click="onSee(row)"
                >查看详情</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <SeeDetail
      type="see"
      :showDetail="false"
      v-if="dialog['see']"
      :row="dialog.row"
      @close="closeDialog('see')"
    />
  </div>
</template>

<style lang="scss" scoped></style>
