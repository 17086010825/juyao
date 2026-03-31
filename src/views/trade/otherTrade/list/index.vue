<!--
 * @Description: 非房产交易列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 10:20:57
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 15:36:07
-->

<script lang="ts" setup>
import { dealOthersPage } from '@/api/trade/other/index'
import { useJump } from '@/hook'
import useEnum from '@/hook/useEnum'
import { useList } from '@/hook/useTable/useList'
import { PERM } from '@/directives/permission/Perm'
const { jumpQuery } = useJump()

const listQuery = reactive({
  dealCode: '',
  dealStatus: '',
  businessType: '',
  makerUserId: '',
  makerDeptId: '',
  makerDates: [],
})
const makerUserIdList = ref([])
const makerDeptIdList = ref([])
const { enumMap, initEnum } = useEnum()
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
} = useList(dealOthersPage, listQuery)

watch(
  makerUserIdList,
  () => {
    listQuery.makerUserId =
      unref(makerUserIdList)[unref(makerUserIdList)?.length - 1]
  },
  { deep: true },
)

watch(
  makerDeptIdList,
  () => {
    listQuery.makerDeptId =
      unref(makerDeptIdList)[unref(makerDeptIdList)?.length - 1]
  },
  { deep: true },
)

function jumpTradeCreate() {
  useJump().jumpQuery('OtherTradeCreate', {})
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
          add-perm-name="unlimited"
          has-add
          add-name="新增"
          @add="jumpTradeCreate"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="交易编号">
              <el-input
                v-model="listQuery.dealCode"
                placeholder="请填写交易编号"
              />
            </QueryItem>

            <QueryItem label="状态">
              <el-select
                class="w-full"
                v-model="listQuery.dealStatus"
                placeholder="请选择状态"
              >
                <el-option
                  v-for="option in enumMap['DealFinanceStatusTypeEnum']"
                  :key="option['code']"
                  :label="option['label']"
                  :value="option['code']"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="业务类型">
              <el-select
                class="w-full"
                v-model="listQuery.businessType"
                placeholder="请选择业务类型"
              >
                <el-option
                  v-for="option in enumMap['deal_other_business']"
                  :key="option['code']"
                  :label="option['label']"
                  :value="option['code']"
                />
              </el-select>
            </QueryItem>

            <QueryItem label="创建人">
              <PeopleSearch
                v-model:model-value="makerUserIdList"
                placeholder="请选择创建人"
              />
            </QueryItem>

            <QueryItem label="创建部门">
              <DeptSearch
                v-model:model-value="makerDeptIdList"
                placeholder="请选择创建部门"
              />
            </QueryItem>

            <QueryItem label="创建时间">
              <el-date-picker
                v-model="listQuery.makerDates"
                type="daterange"
                start-placeholder="开始时间"
                end-placeholder="结束时间"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list" :max-height="maxHeight">
          <el-table-column
            min-width="180"
            prop="dealCode"
            fixed
            label="交易编号"
          >
            <template v-slot="scope">
              <el-button
                link
                type="primary"
                @click="jumpQuery('otherTradeDetail', { id: scope.row.id })"
                >{{ scope.row.dealCode }}</el-button
              >
            </template>
          </el-table-column>
          <el-table-column
            min-width="140px"
            prop="businessName"
            label="业务类型"
          />
          <el-table-column
            min-width="80px"
            prop="dealStatusName"
            label="状态"
          />
          <el-table-column
            min-width="160px"
            prop="createTime"
            label="创建时间"
          />
          <el-table-column
            min-width="130px"
            prop="dealPrice"
            label="成交金额（元）"
          />
          <el-table-column
            min-width="140px"
            prop="createByName"
            label="创建人"
          />
          <el-table-column
            show-overflow-tooltip
            min-width="200px"
            prop="makerDeptName"
            label="创建部门"
          />
          <el-table-column
            show-overflow-tooltip
            min-width="120px"
            prop="businessDescribe"
            label="业务描述"
          />
          <el-table-column label="操作" fixed="right" width="80px">
            <template #default="{ row }">
              <el-link
                type="primary"
                v-auth="[row.butPcPerm, PERM.list_detail]"
                @click="jumpQuery('otherTradeDetail', { id: row.id })"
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
