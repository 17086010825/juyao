<!--
 * @Description: 门店分租合同
 * @Version: 1.0
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:55:56
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import RentDialog from './dialog/RentDialog.vue'
import { subleaseOrderStore } from './store'
const {
  orderState,
  handleCurrentChange,
  search,
  columnList,
  getInit,
  enumMap,
  getList,
  resetFun,
  toDetail,
  openDialog,
  deleteHandler,
  checkHandler,
  requestColumnsChange,
} = subleaseOrderStore()

getList()
getInit()
</script>
<template>
  <div>
    <TableBox
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :all-btn-prop="{
        fileName: '租赁合同',
        search: orderState.listQuery,
        type: 'storeSubLeaseExport',
      }"
      :single-btn-prop="{ tableName: '分租合同', len: 29 }"
      :loading="orderState.tableLoading"
      :current="orderState.listQuery.current"
      :size="orderState.size"
      :total="orderState.total"
      :columns="columnList"
      @currentChange="handleCurrentChange"
      @columnsChange="requestColumnsChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          has-add
          add-perm-name="subleaseOrder:add"
          @search="search"
          @reset="resetFun"
          @add="openDialog('新增', {})"
        >
          <template #show>
            <QueryItem label="合同编号">
              <el-input
                v-model="orderState.listQuery.contractCode"
                placeholder="请输入合同编号"
                clearable
              />
            </QueryItem>
            <QueryItem label="甲方门店">
              <DeptSearch
                ref="deptSearchRef"
                v-model="orderState.listQuery.userIds"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="签订日期">
              <el-date-picker
                v-model="orderState.listQuery.signingDates"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="乙方电话">
              <el-input
                v-model="orderState.listQuery.btelephone"
                placeholder="请输入乙方电话"
              />
            </QueryItem>
            <QueryItem label="乙方姓名">
              <el-input
                v-model="orderState.listQuery.partyB"
                placeholder="请输入乙方姓名"
                clearable
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group
          v-model="orderState.listQuery.toExamineInter"
          @change="search"
        >
          <el-radio-button
            v-for="item in enumMap['StoreCheckEnum']"
            :key="item.code"
            :label="item.code"
            >{{ item.label }}</el-radio-button
          >
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :data="orderState.tableData"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column width="55" label="序号" type="index" />
          <el-table-column
            v-for="item in columnList.filter((v) => v.flagShow === 1)"
            :key="item.fieldName"
            :min-width="item.width"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :show-overflow-tooltip="item.fieldName === 'houseAddress'"
          >
            <template
              v-if="item.fieldName === 'contractCode'"
              #default="{ row }"
            >
              <el-link type="primary" @click="toDetail(row)">{{
                row.contractCode
              }}</el-link>
            </template>
            <template
              v-else-if="item.fieldName === 'toExamine'"
              #default="{ row }"
            >
              <DotStatus
                :status="row.toExamine"
                :options="{ 0: 'wait', 1: 'complete' }"
              >
                {{ !row.toExamine ? '待审核' : '已审核' }}
              </DotStatus>
            </template>
            <template
              v-else-if="item.fieldName === 'leaseAmountType'"
              #default="{ row }"
            >
              {{
                orderState.timeEnum.find(
                  (e) => e.code === row.leaseAmountType,
                ) &&
                orderState.timeEnum.find((e) => e.code === row.leaseAmountType)
                  .name
              }}
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            prop="name"
            align="left"
            label="操作"
            min-width="160"
            fixed="right"
          >
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-button
                  v-auth="[row.butPcPerm, PERM.edit]"
                  link
                  type="primary"
                  class="update-btn"
                  @click="openDialog('修改', row)"
                  >修改</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.delete]"
                  link
                  type="danger"
                  class="update-btn"
                  @click="deleteHandler(row)"
                  >删除</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.flow_adopt]"
                  link
                  type="success"
                  class="update-btn"
                  @click="checkHandler(row)"
                  >审核</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增编辑 -->
    <RentDialog
      v-if="orderState.rent"
      :dialog-type="orderState.dialogType"
      :update-id="orderState.updateId"
      @close="orderState.rent = false"
      @getList="getList"
    />
  </div>
</template>
<style lang="scss" scoped>
@import '@/style/table.scss';
</style>
