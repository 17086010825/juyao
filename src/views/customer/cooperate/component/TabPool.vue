<!--
 * @Description: 合作池Tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 13:06:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-30 08:36:02
-->
<script setup lang="ts">
import useTabPool from '@/views/customer/cooperate/hook/useTabPool'
import useJump from '@/hook/useJump'
import { shortcuts } from '@/utils/utils'
import { PERM } from '@/directives/permission/Perm'

const { jumpQuery } = useJump()
const {
  enumMap,
  columnList,
  poolState,
  setMaxHeight,
  initColumns,
  initEnums,
  getList,
  handleReset,
  handleAccept,
  handleRefuse,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  requestColumnsChange,
  handleSortChange,
} = useTabPool()

watch(
  () => poolState.search.publisherBrokerIds,
  (nVal) => {
    poolState.search.publisherBrokerId =
      nVal?.length > 0 ? nVal.map((v) => v[v.length - 1]) : []
  },
)

const init = () => {
  initEnums()
  initColumns()
  getList()
}

init()
</script>

<template>
  <TableBox
    :total="poolState.total"
    :current="poolState.search.current"
    :size="poolState.search.size"
    :columns="columnList"
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
    @columnsChange="requestColumnsChange"
    @refreshColumn="initColumns"
  >
    <template #header>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="客源">
            <el-input
              v-model="poolState.search.guestInfo"
              placeholder="客源名称模糊搜索"
            />
          </QueryItem>
          <QueryItem label="客户意愿">
            <el-select
              v-model="poolState.search.demandLevel"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['DemandLevelEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="需求类型">
            <el-select
              v-model="poolState.search.demandType"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['NeedTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
          <QueryItem label="发起人">
            <PeopleSearch
              ref="peopleSearchRef"
              v-model="poolState.search.publisherBrokerIds"
              multiple
            />
          </QueryItem>
          <QueryItem label="状态">
            <el-select
              v-model="poolState.search.status"
              multiple
              placeholder="请选择"
              filterable
              class="jy-el-select"
            >
              <el-option
                v-for="item in enumMap['ReceiversStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="发起时间">
            <el-date-picker
              v-model="poolState.search.publisherTime"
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
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="poolState.tableData"
      :max-height="poolState.maxHeight"
      @sort-change="handleSortChange"
    >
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
              @click="
                jumpQuery('customerDetail', {
                  guestId: row.guestId,
                  isFromCooperate: 1,
                })
              "
              >{{ row[item.fieldName] }}</el-button
            >
          </template>
          <template v-else>{{ row[item.fieldName] }}</template>
        </template>
        <!-- 意愿 -->
        <template
          v-else-if="item.fieldName === 'demandLevel'"
          #default="{ row }"
        >
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.details"
              :key="index"
              class="child-row"
            >
              <el-rate
                :model-value="c[`demandLevel`]"
                :max="3"
                size="large"
                disabled
                text-color="#ff9900"
                disabled-void-color="#ccc"
              />
            </div>
          </div>
        </template>
        <!-- 详细需求 -->
        <template v-else-if="item.fieldName === 'details'" #default="{ row }">
          <div class="child-row-wrap">
            <div
              v-for="(c, index) in row.details"
              :key="index"
              class="child-row"
            >
              <span>{{ c[`togetherDetails`] }}</span>
            </div>
          </div>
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
            v-auth="[row.butPcPerm, PERM.flow_adopt]"
            link
            type="primary"
            @click="handleAccept(row)"
            >接 受</el-button
          >
          <el-button
            v-auth="[row.butPcPerm, PERM.flow_reject]"
            link
            type="primary"
            @click="handleRefuse(row)"
            >拒 绝</el-button
          >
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
    display: flex;
    align-items: center;
    gap: 10px;
    height: 40px;
    line-height: 40px;
  }
}
</style>
