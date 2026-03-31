<!--
 * @Description:设备绑定-登录配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 09:52:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:17:47
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import useList from '@/views/backmanagement/deviceBinding/loginConfig/hook/useList'
import LoginWhiteDialog from '@/views/backmanagement/deviceBinding/loginConfig/dialog/LoginWhiteDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  init,
  refresh,
  tabState,
  setMaxHeight,
  handleReset,
  handleSearch,
  handleCurrentChange,
  handleSizeChange,
  handleDelete,
  handleTopChange,
  handleChangeRestrict,
} = useList()

onMounted(() => {
  init()
})
</script>

<template>
  <TableBox
    :show-setting="false"
    :total="tabState.total"
    :current="tabState.search.current"
    :size="tabState.search.size"
    show-toolbar
    content-padding="0"
    @ready="setMaxHeight"
    @currentChange="handleCurrentChange"
    @sizeChange="handleSizeChange"
  >
    <template #header>
      <div class="card-header">
        <div class="card-header-left">
          <div class="title">登录配置</div>
          <div class="switch-box">
            <span class="switch-title">PC端登录限制</span>
            <el-switch
              v-model="tabState.flagPcRestrict"
              :active-value="1"
              :inactive-value="0"
              @change="handleTopChange('pc', Number($event))"
            />
          </div>
          <div class="switch-box">
            <span class="switch-title">App端登录限制</span>
            <el-switch
              v-model="tabState.flagAppRestrict"
              :active-value="1"
              :inactive-value="0"
              @change="handleTopChange('app', Number($event))"
            />
          </div>
        </div>
        <div class="card-header-right">
          <el-button
            v-auth="['loginConfigs:save']"
            type="primary"
            @click="openDialog('LoginWhiteDialog')"
            >新增白名单</el-button
          >
        </div>
      </div>
      <QueryBox @search="handleSearch" @reset="handleReset">
        <template #show>
          <QueryItem label="账号名称">
            <el-input
              v-model="tabState.search.userName"
              placeholder="模糊查询"
            />
          </QueryItem>
          <QueryItem label="所属部门">
            <DeptSearch
              has-format
              check-strictly
              v-model="tabState.search.deptIdList"
              placeholder="请选择所属部门"
              @format="(res) => (tabState.search.deptId = res.id)"
            />
          </QueryItem>
        </template>
        <template #hide>
          <QueryItem label="PC登录限制">
            <el-select
              v-model="tabState.search.flagRestrict"
              placeholder="请选择"
              class="jy-el-select"
            >
              <el-option label="否" :value="0" />
              <el-option label="是" :value="1" />
            </el-select>
          </QueryItem>
          <QueryItem label="App登录限制">
            <el-select
              v-model="tabState.search.flagAppRestrict"
              placeholder="请选择"
              class="jy-el-select"
            >
              <el-option label="否" :value="0" />
              <el-option label="是" :value="1" />
            </el-select>
          </QueryItem>
        </template>
      </QueryBox>
    </template>
    <el-table
      ref="tableRef"
      border
      row-key="id"
      :data="tabState.tableData"
      :max-height="tabState.maxHeight"
    >
      <el-table-column label="账号名称" prop="userName" min-width="100" />
      <el-table-column label="所属部门" prop="deptName" min-width="130" />
      <el-table-column label="不限PC登录" min-width="100">
        <template #default="{ row }">
          <el-switch
            v-model="row.flagRestrict"
            :active-value="1"
            :inactive-value="0"
            @change="handleChangeRestrict('pc', row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="不限App登录" min-width="100">
        <template #default="{ row }">
          <el-switch
            v-model="row.flagAppRestrict"
            :active-value="1"
            :inactive-value="0"
            @change="handleChangeRestrict('app', row)"
          />
        </template>
      </el-table-column>
      <el-table-column label="创建人" prop="createByName" min-width="100" />
      <el-table-column label="创建时间" prop="createTime" min-width="100" />
      <el-table-column
        label="操作"
        min-width="200"
        align="center"
        fixed="right"
      >
        <template #default="{ row }">
          <el-button
            v-auth="[row.butPcPerm, PERM.delete]"
            link
            type="primary"
            @click="handleDelete(row)"
            >删除</el-button
          >
        </template>
      </el-table-column>
    </el-table>

    <!-- 新增白名单 -->
    <LoginWhiteDialog
      v-if="dialog[`LoginWhiteDialog`]"
      @close="closeDialog('LoginWhiteDialog')"
      @submit="closeDialog('LoginWhiteDialog'), refresh()"
    />
  </TableBox>
</template>

<style lang="scss" scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px;
  border-bottom: 1px solid #ebeef5;
  .card-header-left {
    display: flex;
    align-items: center;
    gap: 10px;
    .title {
      border-right: 1px solid #ccc;
      font-size: 16px;
      padding-right: 10px;
      font-weight: bold;
    }
    .switch-box {
      padding-right: 20px;
      .switch-title {
        padding-right: 10px;
      }
    }
  }
}
</style>
