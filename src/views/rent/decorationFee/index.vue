<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 15:21:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 08:58:01
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\BillsConfig.vue
 * @Description: 装修费摊销
-->
<script lang="ts" setup>
import { PERM } from '@/directives/permission/Perm'
import EditDialog from './dialog/EditDialog.vue'
import CloseAmortizationDialog from './dialog/CloseAmortizationDialog.vue'
import ProportionDialog from './dialog/ProportionDialog.vue'
import { useDecorationFeeStore } from './store'
const {
  feeState,
  handleCurrentChange,
  sizeChange,
  getInit,
  enumMap,
  toDetail,
  onSearch,
  closeAmortization,
  columnList,
  onReset,
  getList,
  checkFun,
  dialogChange,
  getInitColumn,
  requestColumnsChange,
  noCheckFun,
} = useDecorationFeeStore()

getInit()
getInitColumn()
</script>
<template>
  <div>
    <TableBox
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :columns="columnList"
      :all-btn-prop="{ fileName: '装修费摊销', search: feeState.listQuery, type: 'storeDecorationAmortization' }"
      :single-btn-prop="{ tableName: '装修费摊销', len: 29 }"
      :loading="feeState.loading"
      :total="feeState.total"
      :show-add="false"
      :current="feeState.listQuery.current"
      :size="feeState.listQuery.size"
      @columns-change="requestColumnsChange"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="单据编号">
              <el-input v-model="feeState.listQuery.documentNo" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="合同编号">
              <el-input v-model="feeState.listQuery.contractCode" placeholder="请输入" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="门店地址">
              <el-input v-model="feeState.listQuery.houseAddress" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select v-model="feeState.listQuery.toExamine" placeholder="请选择">
                <el-option label="待审核" :value="0" />
                <el-option label="已审核" :value="1" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <el-button @click="feeState.proportionDialog = true">装修兑费摊销导出</el-button>
      </template>
      <template #toolbarLeft>
        <el-radio-group v-model="feeState.listQuery.toExamineInter">
          <el-radio-button v-for="item in enumMap['StoreCheckEnum']" :key="item.code" :label="item.code">{{
            item.label
          }}</el-radio-button>
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="feeState.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column type="index" width="60" label="序号" />
          <el-table-column
            v-for="item in columnList"
            :key="item.fieldName"
            :prop="item.fieldName"
            :min-width="item.width"
            :label="item.fieldValue"
          >
            <template v-if="item.fieldName === 'contractCode'" #default="{ row }">
              <el-link v-if="row.toExamine === 1" type="primary" @click="toDetail(row)">{{ row.contractCode }}</el-link>
              <div v-else>{{ row.contractCode }}</div>
            </template>

            <template v-else-if="item.fieldName === 'toExamine'" #default="{ row }">
              <DotStatus :options="{ 0: 'wait', 1: 'complete' }" :status="row.toExamine">
                <span v-if="row.toExamine === 0">待审核</span>
                <span v-if="row.toExamine === 1">已审核</span>
              </DotStatus>
            </template>

            <template v-else-if="item.fieldName === 'state'" #default="{ row }">
              <span>{{ row.state === 0 ? '关闭' : '' }}</span>
              <span>{{ row.state === 1 ? '正常' : '' }}</span>
            </template>

            <template v-else #default="{ row }">
              {{ row[item.fieldName] || '-' }}
            </template>
          </el-table-column>
          <el-table-column prop="test" min-width="160" fixed="right" label="操作" align="left">
            <template #default="scope">
              <div class="editBtn">
                <el-button
                  v-auth="[scope.row.butPcPerm, PERM.close_amortization]"
                  link
                  type="primary"
                  @click="closeAmortization(scope.row)"
                  >关闭摊销</el-button
                >
                <el-button
                  v-auth="[scope.row.butPcPerm, PERM.edit]"
                  link
                  type="primary"
                  @click="dialogChange(scope.row)"
                  >修改</el-button
                >
                <el-button
                  v-auth="[scope.row.butPcPerm, PERM.flow_adopt]"
                  link
                  type="primary"
                  @click="checkFun(scope.row)"
                  >审核</el-button
                >
                <el-button
                  v-auth="[scope.row.butPcPerm, PERM.flow_no_check]"
                  link
                  type="primary"
                  @click="noCheckFun(scope.row)"
                  >反审核</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
      <template #footer />
    </TableBox>
    <!-- 关闭摊销 -->
    <CloseAmortizationDialog
      v-if="feeState.closeAmor"
      :amortize-id="feeState.amortizeId"
      @onCancel="feeState.closeAmor = false"
      @getList="getList"
    />
    <!-- 修改 -->
    <EditDialog v-if="feeState.editDialog" @onCancel="feeState.editDialog = false" @getList="getList" />
    <!-- 摊销比例导出 -->
    <ProportionDialog v-if="feeState.proportionDialog" @onCancel="feeState.proportionDialog = false" />
  </div>
</template>
<style lang="scss" scoped>
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
