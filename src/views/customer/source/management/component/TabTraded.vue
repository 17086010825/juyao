<!--
 * @Description: 已成交Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 11:13:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 16:10:10
-->
<script setup lang="ts">
import useJump from '@/hook/useJump'
import useColor from '@/hook/useColor'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'
import useTabTraded from '@/views/customer/source/management/hook/useTabTraded'

const { jumpQuery } = useJump()
const { getColor, getName } = useColor()
const {
  enumMap,
  initEnums,
  columnList,
  tabTradedState,
  setMaxHeight,
  initColumns,
  getList,
  requestColumnsChange,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
  handleIntervalChange,
  addMergeRowClass,
  handleSortChange
} = useTabTraded()

const open = () => {
  console.log('--------')
}

const init = async () => {
  await initEnums()
  await initColumns()
  getList()
}

init()

watch(
  () => tabTradedState.search.createByLists,
  (nVal) => {
    tabTradedState.search.createByList = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)
watch(
  () => tabTradedState.search.createDeptIdLists,
  (nVal) => {
    tabTradedState.search.createDeptIdList = nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  }
)

defineExpose({
  refresh: getList,
})
</script>

<template>
  <TableBox :total="tabTradedState.total" :current="tabTradedState.search.current" :size="tabTradedState.search.size"
    :columns="columnList" content-padding="0" @ready="setMaxHeight" @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange" @columnsChange="requestColumnsChange" @refreshColumn="initColumns">
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="客源信息">
            <el-input v-model.trim="tabTradedState.search.guestInfo" placeholder="客户姓名、联系方式、客源编号" />
          </QueryItem>
          <QueryItem label="标签">
            <el-select v-model="tabTradedState.search.demandLabelList" multiple placeholder="请选择" filterable
              class="jy-el-select">
              <el-option v-for="item in enumMap['GuestLabelEnum']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="成交时间">
            <el-date-picker v-model="tabTradedState.search.dealTimeList" type="daterange" unlink-panels
              range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :shortcuts="shortcuts" size="default"
              format="YYYY/MM/DD" value-format="YYYY-MM-DD" />
          </QueryItem>
          <QueryItem label="维护人">
            <PeopleSearch ref="peopleSearchRef" v-model="tabTradedState.search.createByLists" multiple />
          </QueryItem>
          <QueryItem label="部门">
            <DeptSearch ref="deptSearchRef" v-model="tabTradedState.search.createDeptIdLists" input-width="410px"
              multiple />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="心里价位">
            <IntervalSearch :placeholder="tabTradedState.search.XLJW" :enums="enumMap['HouseNewTotalPriceScreenEnum']"
              unit="万元" @change="handleIntervalChange($event, 'XLJW')" />
          </QueryItem>
          <QueryItem label="面积">
            <IntervalSearch :placeholder="tabTradedState.search.JZMJ" :enums="enumMap['HouseNewAreaScreenEnum']" unit="㎡"
              @change="handleIntervalChange($event, 'JZMJ')" />
          </QueryItem>
          <QueryItem label="意向居室">
            <el-select v-model="tabTradedState.search.roomList" multiple placeholder="请选择" filterable
              class="jy-el-select">
              <el-option v-for="item in enumMap['AppHouseNewsLayoutEnum']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="委托时间">
            <el-date-picker v-model="tabTradedState.search.createTimeList" type="daterange" unlink-panels
              range-separator="至" start-placeholder="开始日期" end-placeholder="结束日期" :shortcuts="shortcuts" size="default"
              format="YYYY/MM/DD" value-format="YYYY-MM-DD" />
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table ref="tableRef" border row-key="id" :data="tabTradedState.tableData" :max-height="tabTradedState.maxHeight"
      @sort-change="handleSortChange">
      <el-table-column v-for="item in columnList.filter((v) => v.flagShow === 1)" :key="item.fieldName"
        :prop="item.fieldName" :label="item.fieldValue" :min-width="item.width || 100"
        :class-name="addMergeRowClass(item)" :sortable="item.flagSort ? 'custom' : false"
        :fixed="item.fixed !== 'none' ? item.fixed : false" :align="item.position">
        <!-- 姓名 -->
        <template v-if="item.fieldName === 'guestName'" #default="{ row }">
          <template v-if="row.butPcPerm?.includes(PERM.guest_detail)">
            <el-button link type="primary" @click="jumpQuery('customerDetail', { guestId: row.id })">{{
              row[item.fieldName]
            }}</el-button>
          </template>
          <template v-else>{{ row[item.fieldName] }}</template>
        </template>
        <!-- 标签 1:连环单 2：合作 3： 合作 4：即将逾期 5：带看 -->
        <template v-else-if="item.fieldName === 'demandLabel'" #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.detailList" :key="index" class="child-row label-wrap">
              <div v-for="label in c[item.fieldName]?.filter((v) => v !== 0)" :key="label"
                :class="getColor('customerDemandLabel', label)">
                {{ getName('customerDemandLabel', label) }}
              </div>
            </div>
          </div>
        </template>
        <!-- 委托时间 -->
        <template v-else-if="item.fieldName === 'entrustTime'" #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.detailList" :key="index" class="child-row">{{ c[item.fieldName] }}</div>
          </div>
        </template>
        <!-- 成交时间 -->
        <template v-else-if="item.fieldName === 'dealTime'" #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.detailList" :key="index" class="child-row">{{ c[item.fieldName] }}</div>
          </div>
        </template>
        <!-- 详细需求 -->
        <template v-else-if="item.fieldName === 'guestInfoDetail'" #default="{ row }">
          <div class="child-row-wrap">
            <div v-for="(c, index) in row.detailList" :key="index" class="child-row">{{ c[item.fieldName] }}</div>
          </div>
        </template>
        <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
      </el-table-column>
      <el-table-column label="操作" min-width="100" align="center" fixed="right">
        <template #default="{ row }">
          <!-- TODO:需求？ -->
          <el-button link type="primary" @click="open(row)">查看交易 </el-button>
        </template>
      </el-table-column>
    </el-table>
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
</style>
