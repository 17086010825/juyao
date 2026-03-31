<!--
 * @Description: 合同模板设置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-29 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 13:41:21
-->

<script lang="ts" setup>
import { reactive } from 'vue'
import { usePage } from './hook/usePage'
import Edit from './components/Edit/index.vue'
import SetTemplate from './components/SetTemplate/hook/index.vue'
import { useList } from '@/hook/useTable/useList'
import { useTemplateContractStore } from '@/views/trade/correlationConfig/contractTemplate/store/useTemplateContractStore'
import { secondHandContractPage } from '@/api/trade/Contracts'
import { PERM } from '@/directives/permission/Perm'
const listQuery = reactive({
  templateName: '',
  dealType: '',
  agreementType: '',
})
const { list, onSearch, onReset } = useList(secondHandContractPage, listQuery)
const {
  editComplete,
  setComplete,
  openAdd,
  closeDialog,
  dialog,
  addComplete,
  openSet,
  openEdit,
  delFun,
} = usePage(onSearch)
const { getBindValueList } = useTemplateContractStore()
onSearch()
getBindValueList()
</script>
<template>
  <div>
    <TableBox :show-setting="false" :pagination="false">
      <template #header>
        <QueryBox
          has-add
          :add-perm-name="'unlimited'"
          @search="onSearch"
          @reset="onReset"
          @add="openAdd"
        >
          <template #show>
            <QueryItem label="模板名称">
              <el-input
                v-model="listQuery.templateName"
                placeholder="请输入模板名称"
                clearable
              />
            </QueryItem>
            <QueryItem label="交易类型">
              <el-input
                v-model="listQuery.dealType"
                placeholder="请输入模板名称"
                clearable
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="合同类型">
              <el-input
                v-model="listQuery.agreementType"
                placeholder="请输入模板名称"
                clearable
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default>
        <el-table :data="list">
          <el-table-column prop="templateName" label="模板名称" />
          <el-table-column prop="dealTypeName" label="交易类型" />
          <el-table-column prop="contractTypeName" label="合同类型" />
          <el-table-column prop="updateByName" label="操作人" />
          <el-table-column prop="createTime" label="创建时间" />
          <el-table-column label="操作">
            <template #default="scope">
              <div class="flex gap-10px">
                <el-button
                  link
                  type="primary"
                  @click="openSet(scope.row)"
                  v-auth="[scope.row.butPcPerm, PERM.configure]"
                  >设置</el-button
                >
                <el-button
                  link
                  type="primary"
                  @click="openEdit(scope.row)"
                  v-auth="[scope.row.butPcPerm, PERM.edit]"
                  >修改</el-button
                >
                <el-button
                  link
                  type="danger"
                  @click="delFun(scope.row)"
                  v-auth="[scope.row.butPcPerm, PERM.delete]"
                  >删除</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增模板 -->
    <Edit
      v-if="dialog['new']"
      title="新增模板"
      @close="closeDialog('new')"
      @complete="addComplete"
    />
    <!-- 修改模板 -->
    <Edit
      v-if="dialog['edit']"
      title="修改模板"
      type="edit"
      :data="dialog['row']"
      @close="closeDialog('edit')"
      @complete="editComplete"
    />
    <!-- 设置模板 -->
    <SetTemplate
      v-if="dialog['config']"
      title="设置模板"
      :data="dialog['row']"
      @close="closeDialog('config')"
      @complete="setComplete"
    />
  </div>
</template>
