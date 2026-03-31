<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 10:26:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 08:57:27
 * @FilePath: \juyao-platform\src\views\rent\expense\BillsConfig.vue
 * @Description: 费用摊销
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import Address from './dialog/Address.vue'
import DotStatus from '@/components/DotStatus/index.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { useExpenseStore } from './store/index'
const {
  exState,
  handleCurrentChange,
  getInitColumn,
  requestColumnsChange,
  columnList,
  onSearch,
  toDetails,
  onReset,
  onUpdateAddress,
  getList,
  sizeChange,
  initEnum,
  enumMap,
  onStatusChange,
} = useExpenseStore()

getList()
getInitColumn()
initEnum()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :show-toolbar="true"
      :loading="exState.loading"
      :total="exState.total"
      :show-add="false"
      :show-export="true"
      :show-export-all="true"
      :all-btn-prop="{ fileName: '费用摊销', search: exState.listQuery, type: 'storeDecorationAmortization' }"
      :single-btn-prop="{ tableName: '费用摊销', len: 29 }"
      :current="exState.listQuery.current"
      :size="exState.size"
      @columns-change="requestColumnsChange"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="单据编号">
              <el-input v-model="exState.listQuery.documentNo" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="部门">
              <DeptSearch ref="deptSearchRef" v-model="exState.listQuery.userIds" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="门店地址">
              <el-input v-model="exState.listQuery.houseAddress" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="单据日期">
              <el-date-picker
                v-model="exState.listQuery.documentDate"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group v-model="exState.listQuery.typeInter" @change="onStatusChange">
          <el-radio-button v-for="item in enumMap['StoreAmortizationEnum']" :key="item.code" :label="item.code">{{
            item.label
          }}</el-radio-button>
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :style="{ height: maxHeight + 'px' }" border :data="exState.tableData">
          <el-table-column type="index" width="80" label="序号" />
          <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            :prop="item.fieldName"
            :min-width="item.width"
            :label="item.fieldValue"
          >
            <template v-if="item.fieldName === 'documentNo'" #default="{ row }">
              <el-link v-if="true" type="primary" @click="toDetails(row)"> {{ row.documentNo }}</el-link>
              <div v-else>{{ row.documentNo }}</div>
            </template>

            <template v-else-if="item.fieldName === 'deptProportions'" #default="{ row }">
              <span v-for="(item, key) in row.deptProportions" :key="key">
                <span v-for="(item1, key1) in item" :key="key1"> {{ key1 }}:{{ (item1 * 100).toFixed(2) }}% </span>
              </span>
            </template>

            <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
          </el-table-column>
          <!-- <el-table-column fixed="right" min-width="100" align="left" label="操作">
            <template #default="{ row }">
              <el-link v-if="row.storeId === 0" type="primary" @click="onUpdateAddress(row)">修改地址</el-link>
            </template>
          </el-table-column> -->
        </el-table>
      </template>
      <template #footer />
    </TableBox>
    <!-- 修改地址 -->
    <Address
      v-if="exState.assressDialog"
      :id="exState.id"
      @getList="getList"
      @on-cancel="exState.assressDialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
