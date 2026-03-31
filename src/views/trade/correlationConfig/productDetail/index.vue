<!--
 * @Description: 项目明细
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 13:46:40
-->
<script setup lang="ts">
import HeaderTitle from '@/views/trade/correlationConfig/components/HeaderTitle/HeaderTitle.vue'
import useDialog from '@/hook/useDialog'
import { usePage } from '@/views/trade/correlationConfig/productDetail/hook/usePage'
import Edit from './components/Edit/index.vue'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'
const { openDialog, closeDialog, dialog } = useDialog()
const listQuery = reactive({
  dealType: '',
  projectType: '',
  expendType: '',
})
const { onSearch, dataList, onEnable, onDisable } = usePage(listQuery)
const { enumMap, initEnum } = useEnum()
function openAdd() {
  openDialog('new')
}
function openEdit(row) {
  openDialog('edit', row)
}
function closeAdd() {
  closeDialog('new')
}
function closeEdit() {
  closeDialog('edit')
  onSearch()
}
function addComplete() {
  onSearch()
  closeAdd()
}
function editComplete() {
  onSearch()
  closeEdit()
}
onSearch()
initEnum()
watch(
  () => listQuery.dealType,
  () => {
    onSearch()
  },
)
watch(
  () => listQuery.projectType,
  () => {
    onSearch()
  },
)
</script>
<template>
  <div class="box">
    <HeaderTitle>项目明细</HeaderTitle>
    <div class="header">
      <div>交易类型</div>
      <el-select v-model="listQuery.dealType" clearable placeholder="请选择">
        <el-option
          v-for="item in enumMap['DealTypeEnum']"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        />
      </el-select>
      <div>项目类型</div>
      <el-select v-model="listQuery.projectType" clearable placeholder="请选择">
        <el-option
          v-for="item in enumMap['ProjectTypeEnum']"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        />
      </el-select>
      <div class="text-right">
        <el-button type="success" size="large" @click="openAdd">新增</el-button>
      </div>
    </div>
    <main class="main">
      <el-table :data="dataList" max-height="600">
        <el-table-column label="序号" type="index" width="70" />
        <el-table-column label="交易类型" prop="dealTypeName" min-width="120" />
        <el-table-column
          label="项目类型"
          prop="projectTypeName"
          min-width="120"
        />
        <el-table-column
          label="项目明细"
          prop="projectDetailName"
          min-width="120"
        />
        <el-table-column label="是否默认" prop="flagDefault" min-width="120">
          <template #default="scope">
            <dot-status
              :options="{ 0: 'fail', 1: 'complete' }"
              :status="scope.row.flagDefault"
              >{{ scope.row.flagDefault ? '是' : '否' }}</dot-status
            >
          </template>
        </el-table-column>
        <el-table-column
          label="属于业务收款"
          prop="flagCollection"
          min-width="120"
        >
          <template #default="scope">
            <dot-status
              :options="{ 0: 'fail', 1: 'complete' }"
              :status="scope.row.flagCollection"
              >{{ scope.row.flagCollection ? '是' : '否' }}</dot-status
            >
          </template>
        </el-table-column>
        <el-table-column
          label="属于成本支出"
          prop="flagCostExpend"
          min-width="120"
        >
          <template #default="scope">
            <dot-status
              :options="{ 0: 'fail', 1: 'complete' }"
              :status="scope.row.flagCostExpend"
              >{{ scope.row.flagCostExpend ? '是' : '否' }}</dot-status
            >
          </template>
        </el-table-column>
        <el-table-column
          label="支出类型"
          prop="expendTypeName"
          min-width="120"
        />
        <el-table-column label="状态" prop="statusName">
          <template #default="{ row }">
            <DotStatus
              :options="{ '1': 'complete', '0': 'fail' }"
              :status="row.status"
            >
              <span v-if="row.status === '1'">启用</span>
              <span v-else>禁用</span>
            </DotStatus>
          </template>
        </el-table-column>
        <el-table-column label="操作" width="120" fixed="right">
          <template #default="{ row }">
            <el-button
              link
              type="primary"
              @click="openEdit(row)"
              v-auth="[row.butPcPerm, PERM.edit]"
              >修改</el-button
            >
            <el-button
              link
              type="success"
              @click="onEnable(row)"
              v-auth="[row.butPcPerm, PERM.enable]"
              >启用</el-button
            >
            <el-button
              link
              type="danger"
              @click="onDisable(row)"
              v-auth="[row.butPcPerm, PERM.disable]"
              >禁用</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </main>
    <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
    <Edit
      v-if="dialog['edit']"
      :row="dialog['row']"
      dialog-type="edit"
      @close="closeEdit"
      @complete="editComplete"
    />
  </div>
</template>

<style scoped lang="scss">
.box {
  padding: 20px;
  background: #fff;
  .header {
    margin: 20px 0;
    display: grid;
    align-items: center;
    grid-template-columns: auto 140px auto 140px 1fr;
    gap: 10px;
  }
}
</style>
