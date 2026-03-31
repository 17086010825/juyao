<!--
 * @Author: bowen
 * @Date: 2022-11-24 09:28:04
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-18 19:02:55
 * @Description: 提成规则配置
-->
<script setup lang="ts">
import Add from './dialog/AddRule.vue'
import { getJobListNoPage } from '@/api/backmanagement'
import { PERM } from '@/directives/permission/Perm'

import { useCommissionRuleStore } from '@/views/personnel/setting/commissionRule/store/useCommissionRuleStore'
const {
  commissionState,
  dialogState,
  handleCurrentChange,
  getList,
  sizeChange,
  lookRule,
  addClick,
  search,
  resetFun,
  deleteClick,
  openClose
} = useCommissionRuleStore()
const jobList = ref([])

getList()
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="commissionState.loading"
      :total="commissionState.total"
      :show-toolbar="true"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="true"
          add-name="新增提成规则"
          add-perm-name="wageRuleConfig:save"
          @add="addClick"
          @search="search"
          @reset="resetFun"
        >
          <template #show>
            <QueryItem label="规则名称">
              <el-input
                v-model="commissionState.listQuery.ruleName"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                v-model="commissionState.listQuery.flagValid"
                placeholder="请选择"
              >
                <el-option label="启用" :value="1" />
                <el-option label="禁用" :value="0" />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          :data="commissionState.tableData"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column
            prop="ruleName"
            align="center"
            label="规则名称"
            min-width="100"
          />
          <el-table-column
            prop="makeUserName"
            align="center"
            label="创建人"
            min-width="100"
          />
          <el-table-column
            prop="createTime"
            align="center"
            label="创建时间"
            min-width="100"
          />
          <el-table-column
            prop="flagValid"
            align="center"
            label="状态"
            min-width="100"
          >
            <template #default="{ row }">
              {{ row.flagValid === 0 ? '禁用' : '启用' }}
            </template>
          </el-table-column>
          <el-table-column
            label="操作"
            align="center"
            min-width="100"
            fixed="right"
          >
            <template #default="{ row }">
              <el-button
                v-auth="[row.butPcPerm, PERM.see_details]"
                link
                type="primary"
                @click="lookRule(row)"
              >
                查看
              </el-button>
              <el-button link type="primary" @click="openClose(row,'close')">禁用</el-button>
              <el-button link type="primary" @click="openClose(row,'open')">启用</el-button>
              <el-button
                link
                type="primary"
                @click="
                  ;(dialogState.dialogInfo = {
                    title: '修改',
                    id: row.id,
                    version: row.version,
                  }),
                    (dialogState.visible = true)
                "
                >修改</el-button
              >
              <el-button link type="primary" @click="deleteClick(row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增提成规则 -->
    <Add
      v-if="dialogState.visible"
      :dialog-info="dialogState.dialogInfo"
      @on-cancel="dialogState.visible = false"
      @refresh="getList"
    />
  </div>
</template>
