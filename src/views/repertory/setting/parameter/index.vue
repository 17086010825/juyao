<!--
 * @Descripttion: 基础参数
 * @version: 1.0
 * @Author: 孙竟尧
 * @Date: 2021-04-29 14:34:29
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 14:31:40
-->
<template>
  <div v-loading="loading" class="parameter-container">
    <!-- 检索 -->

    <TableBox :column-list="columnList" :has-header="false" :has-footer="false">
      <template #header>
        <el-button type="primary" @click="initConfig()">同步当前期间</el-button>
        <el-button type="primary" @click="initImmediate()"
          >同步即时库存</el-button
        >
        <QueryBox :has-search="false" :has-reset="false" :has-more="false">
          <template #show>
            <QueryItem label="会计期间">{{ baseInfo.duration }}</QueryItem>
            <QueryItem label="盘点中">{{
              baseInfo.makeStatus ? '是' : '否'
            }}</QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <div id="table-id" ref="tableRef">
          <el-table
            ref="elTable"
            border
            class="hz-house-table"
            :data="tableData"
            :max-height="maxHeight"
          >
            <el-table-column prop="duration" label="期间" />
            <el-table-column prop="startDate" label="起始日期" />
            <el-table-column prop="endDate" label="截止日期" />
            <el-table-column prop="checkAccounts" label="结账状态">
              <template #default="{ row }">{{
                row.checkAccounts ? '是' : '否'
              }}</template>
            </el-table-column>
          </el-table>
        </div>
      </template>
    </TableBox>
  </div>
</template>

<script setup lang="ts">
import { listConfig } from '@/api/inAndOutManagement'
import { isLoading as loading } from '@/utils/http'
import { useTableColumns } from '@/hook'
import { initConfig, initImmediate } from '@/api/product'
const { columnList, initTableColumns } = useTableColumns()

const data = reactive({
  tableData: [],
  baseInfo: {},
})
const { tableData, baseInfo } = toRefs(data)
initTableColumns('inventory_config')
async function getList() {
  const res = await listConfig({ year: '' })
  const { details = [] } = res.data || []
  data.tableData = details
  data.baseInfo = res.data
}
getList()
</script>
