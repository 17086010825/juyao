<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-30 13:14:01
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 08:58:32
 * @FilePath: \juyao-platform\src\views\rent\goods\BillsConfig.vue
 * @Description: 物品摊销
-->
<script lang="ts" setup>
import AddressVue from './dialog/Address.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { useGoodsStore } from './store/index'
const {
  goodsState,
  onSearch,
  toDetails,
  columnList,
  getInitColumn,
  requestColumnsChange,
  sizeChange,
  resetFun,
  onUpdateAddress,
  getList,
  handleCurrentChange,
  initEnum,
  enumMap,
  onStatusChange,
} = useGoodsStore()
getList()
getInitColumn()
initEnum()
</script>
<template>
  <div>
    <TableBox
      :columns="columnList"
      :show-add="false"
      :loading="goodsState.loading"
      :total="goodsState.total"
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :all-btn-prop="{ fileName: '物品摊销', search: goodsState.listQuery, type: 'storeItemsAmortization' }"
      :single-btn-prop="{ tableName: '物品摊销', len: 29 }"
      :current="goodsState.listQuery.current"
      :size="goodsState.listQuery.size"
      @columns-change="requestColumnsChange"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="onSearch" @reset="resetFun">
          <template #show>
            <QueryItem label="单据编号">
              <el-input v-model="goodsState.listQuery.documentNo" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="领用部门">
              <DeptSearch ref="deptSearchRef" v-model="goodsState.listQuery.userIds" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="门店地址">
              <el-input v-model="goodsState.listQuery.houseAddress" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="物料名称">
              <el-input v-model="goodsState.listQuery.materialName" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="会计期间">
              <el-cascader
                v-model="goodsState.listQuery.durationBegin"
                style="width: 100%"
                :options="goodsState.accountingOptions"
                :props="{ expandTrigger: 'hover' }"
              />
            </QueryItem>
            <QueryItem label="出库日期">
              <el-date-picker
                v-model="goodsState.listQuery.deliveryDate"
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
        <el-radio-group v-model="goodsState.listQuery.typeInter" @change="onStatusChange">
          <el-radio-button v-for="item in enumMap['StoreAmortizationEnum']" :key="item.code" :label="item.code">{{
            item.label
          }}</el-radio-button>
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="goodsState.tableData" :style="{ height: maxHeight + 'px' }">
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
            <template v-else #default="{ row }">{{ row[item.fieldName] || '-' }}</template>
          </el-table-column>
          <el-table-column fixed="right" min-width="100" align="left" label="操作">
            <template #default="{ row }">
              <el-link v-if="row.storeId === 0" type="primary" @click="onUpdateAddress(row)">修改地址</el-link>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 修改地址 -->
    <AddressVue
      v-if="goodsState.assressDialog"
      :id="goodsState.id"
      @getList="getList"
      @on-cancel="goodsState.assressDialog = false"
    />
  </div>
</template>
<style lang="scss" scoped>
.hz-date-box {
  display: flex;
}
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
