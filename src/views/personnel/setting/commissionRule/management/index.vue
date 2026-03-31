<!--
 * @Author: bowen
 * @Date: 2022-11-24 09:28:54
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-09 08:43:08
 * @Description: 提成规则管理
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import AddRule from '../dialog/AddRule.vue'
import Detailed from '@/views/personnel/setting/commissionRule/management/dialog/Detailed.vue'
import { PERM } from '@/directives/permission/Perm'
import * as api from '@/api/personnel'
const route = useRoute()

const state = reactive({
  loading: false,
  total: 0,
  tableData: [],
  paging: {
    size: 20,
    current: 1,
  },
})
const dialogState = reactive({
  visible: false,
  dialogInfo: {},
  detailed: false,
  detailedRuleId: '',
})

/* 初始化列表 */
const getList = async () => {
  const res = await api.wageRuleConfigs(route.query.jobId, route.query.dealType, state.paging)
  state.tableData = res.data
  state.total = res.total
}

/* 查看 */
const lookClick = (row) => {
  dialogState.detailed = true
  dialogState.detailedRuleId = row.id
}

/* 编辑 */
const editClick = (row) => {
  dialogState.dialogInfo = { jobId: row.id, dealType: row.dealType, title: '编辑' }
  dialogState.visible = true
}

/* 新增 */
const addRule = () => {
  dialogState.dialogInfo = { title: '新增' }
  dialogState.visible = true
}
/* 分页 */
const handleCurrentChange = (current) => {
  state.paging.current = current
  getList()
}
const sizeChange = (size) => {
  state.paging.size = size
  state.paging.current = 1
  getList()
}

getList()
</script>
<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="state.loading"
      :total="state.total"
      :show-toolbar="true"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #toolbarRight>
        <el-button @click="addRule">新增提成规则</el-button>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="state.tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column prop="ruleName" label="规则名称" min-width="100" />
          <el-table-column prop="ruleDescribe" label="描述" min-width="100" />
          <el-table-column prop="executeDate" label="执行日期" min-width="150" />
          <el-table-column prop="createTime" label="创建时间" min-width="150" />
          <el-table-column prop="createByName" label="操作人" min-width="100" />
          <el-table-column prop="createTime" label="创建时间" min-width="150" />
          <el-table-column prop="executeStatusName" label="状态" min-width="100" />
          <el-table-column label="操作" min-width="120" fixed="right">
            <template #default="{ row }">
              <el-button link type="primary" @click="lookClick(row)">查看</el-button>
              <el-button link type="primary" @click="editClick(row)">编辑</el-button>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增提成规则 -->
    <AddRule
      v-if="dialogState.visible"
      :dialog-info="dialogState.dialogInfo"
      @on-cancel="dialogState.visible = false"
      @get-list="getList"
    />
    <!-- 查看 -->
    <Detailed
      v-if="dialogState.detailed"
      :rule-id="dialogState.detailedRuleId"
      @on-cancel="dialogState.detailed = false"
    />
  </div>
</template>
