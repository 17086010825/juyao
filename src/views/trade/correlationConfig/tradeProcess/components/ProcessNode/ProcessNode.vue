<!--
 * @Description: 流程节点
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import Edit from './components/Edit/index.vue'
import useDialog from '@/hook/useDialog'
import ProcessConfig from '@/views/trade/correlationConfig/tradeProcess/components/TradeProcessPage/components/ProcessConfig/ProcessConfig.vue'
import { useProcessNode } from '@/views/trade/correlationConfig/tradeProcess/components/ProcessNode/hook/useProcessNode'
import { PERM } from '@/directives/permission/Perm'
import useEnum from '@/hook/useEnum'
const listQuery = reactive({
  dealType: '',
})
const { enumMap, initEnum } = useEnum()
const { init, dataList, onEnable, onDisable } = useProcessNode(listQuery)
const { dialog, openDialog, closeDialog } = useDialog()
watch(
  () => listQuery.dealType,
  () => {
    init()
  },
)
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
}
function addComplete() {
  closeAdd()
  init()
}
function editComplete() {
  closeEdit()
  init()
}
initEnum()
init()
</script>
<template>
  <div class="processNode">
    <div class="header">
      <div>交易类型</div>
      <div class="header-select-box">
        <el-select
          v-model="listQuery.dealType"
          class="header-select"
          placeholder="请选择交易类型"
        >
          <el-option
            v-for="item in enumMap['DealTypeEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </div>
      <el-button type="success" size="large" @click="openAdd">新增</el-button>
    </div>
    <main class="main">
      <el-table :data="dataList" border max-height="500">
        <el-table-column label="排序" prop="ord" width="70">
          <template #default="{ row }">
            <div class="order">{{ row.ord }}</div>
          </template>
        </el-table-column>
        <el-table-column label="节点名称" prop="nodeName" min-width="120px" />
        <el-table-column label="负责人类型" prop="nodePersonTypeName" />
        <el-table-column label="交易类型" prop="dealTypeName" />
        <el-table-column label="状态" prop="status">
          <template #default="{ row }">
            <DotStatus
              :options="{ 1: 'complete', 0: 'fail', null: 'fail' }"
              :status="row.status"
            >
              <span v-if="row.status === 1">启用</span>
              <span v-else>禁用</span>
            </DotStatus>
          </template>
        </el-table-column>
        <el-table-column label="操作">
          <template #default="{ row }">
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openEdit(row)"
              >修改</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.enable]"
              link
              type="success"
              @click="onEnable(row)"
              >启用</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.disable]"
              link
              type="danger"
              @click="onDisable(row)"
              >禁用</el-button
            >
          </template>
        </el-table-column>
      </el-table>
    </main>
    <Edit v-if="dialog['new']" @close="closeAdd" @complete="addComplete" />
    <Edit
      v-if="dialog['edit']"
      dialog-type="edit"
      :row="dialog['row']"
      @close="closeEdit"
      @complete="editComplete"
    />
  </div>
</template>
<style scoped lang="scss">
.processNode {
  margin: 10px 0;

  .header {
    display: flex;
    align-items: center;

    .header-select-box {
      flex-grow: 1;
      margin-left: 10px;

      .header-select {
        width: 160px;
      }
    }
  }
  .main {
    padding-top: 10px;
    .order {
      width: 30px;
      border: 1px solid #ccc;
      text-align: center;
    }
  }
}
</style>
