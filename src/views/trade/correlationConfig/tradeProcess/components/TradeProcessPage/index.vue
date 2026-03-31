<!--
 * @Description: 交易流程
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 13:43:19
-->
<script setup lang="ts">
import { useTradeProcess } from '@/views/trade/correlationConfig/tradeProcess/components/TradeProcessPage/hook/useTradeProcess'
import Edit from './components/Edit/index.vue'
import useDialog from '@/hook/useDialog'
import ProcessConfig from '@/views/trade/correlationConfig/tradeProcess/components/TradeProcessPage/components/ProcessConfig/ProcessConfig.vue'
import useEnum from '@/hook/useEnum'
import { PERM } from '@/directives/permission/Perm'
const { enumMap, initEnum } = useEnum()
const listQuery = reactive({
  dealType: '',
})
const { init, dataList, onDelete } = useTradeProcess(listQuery)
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
  init()
  closeAdd()
}
function editComplete() {
  init()
  closeEdit()
}
function openConfig(row) {
  //
  openDialog('config', row.id)
}
function closeConfig() {
  closeDialog('config')
}
function configComplete() {
  closeConfig()
}
initEnum()
init()
</script>
<template>
  <div class="tradeProcess">
    <div class="header">
      <div>交易类型</div>
      <div class="header-select-box">
        <el-select
          v-model="listQuery.tradeType"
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
        <el-table-column label="流程名称" prop="flowName" />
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
              v-auth="[row.butPcPerm, PERM.configure]"
              link
              type="primary"
              @click="openConfig(row)"
              >流程配置</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.edit]"
              link
              type="primary"
              @click="openEdit(row)"
              >修改</el-button
            >
            <el-button
              v-auth="[row.butPcPerm, PERM.delete]"
              link
              type="danger"
              @click="onDelete(row)"
              >删除</el-button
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
    <ProcessConfig
      v-if="dialog['config']"
      :id="dialog.id"
      @close="closeConfig"
      @complete="configComplete"
    />
  </div>
</template>
<style scoped lang="scss">
.tradeProcess {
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
