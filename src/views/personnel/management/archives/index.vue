<!--
 * @Description: 人事档案
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 08:11:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-07 09:21:00
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import { useSearchStore } from '@/views/personnel/management/archives/store/searchStore'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import LogDialog from '@/views/personnel/management/archives/dialog/LogDialog.vue'
import ArchivesDialog from '@/views/personnel/management/archives/dialog/ArchivesDialog.vue'
import AuthorizationDialog from '@/views/personnel/management/archives/dialog/AuthorizationDialog.vue'
import ChangeDialog from '@/views/personnel/management/archives/dialog/ChangeDialog.vue'
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  searchState,
  handleSearch,
  handleReset,
  handleCurrentChange,
  handleSizeChange,
} = useSearchStore()
const {
  archivesState,
  logDialogState,
  changeDialogState,
  archivesDialogState,
  authorizationDialogState,
  setMaxHeight,
  openArchivesDialog,
  linkToEdit,
  initColumns,
  initEnums,
  enumMap,
  columnList,
  getList,
  requestColumnsChange,
  openAuthorizationDialog,
  handleResetPassword,
  handleLockUser,
  handleUnLockUser,
  handleDeleteUser,
} = useArchivesStore()

const handleSubmitChangeDialog = () => {
  closeDialog('changeDialog')
  getList()
}

watch(
  () => searchState.listSearch.deptIds,
  (nVal) => {
    searchState.listSearch.deptId =
      nVal?.length > 0 ? nVal[nVal.length - 1] : ''
  },
)

const init = () => {
  initEnums()
  initColumns()
  getList()
}

init()
</script>
<template>
  <div v-loading="loading" class="archives-container">
    <TableBox
      :total="archivesState.total"
      :size="searchState.listSearch.size"
      :current="searchState.listSearch.current"
      :columns="columnList"
      @currentChange="handleCurrentChange"
      @sizeChange="handleSizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
      @ready="setMaxHeight"
    >
      <template #header>
        <QueryBox
          :has-add="true"
          add-name="新增用户"
          @add="openArchivesDialog"
          @search="handleSearch"
          @reset="handleReset"
          add-perm-name="admin:user:save"
        >
          <template #show>
            <QueryItem label="检索类型">
              <el-select
                v-model="searchState.listSearch.searchType"
                placeholder="请选择"
                filterable
                class="jy-mixin-select"
              >
                <el-option label="用户名" value="userName" />
                <el-option label="员工姓名" value="staffName" />
                <el-option label="员工编码" value="userCode" />
                <el-option label="手机号码" value="userPhone" />
              </el-select>
              <el-input
                v-model.trim="searchState.listSearch.searchTypeValue"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="员工部门">
              <DeptSearch
                ref="deptSearchRef"
                v-model="searchState.listSearch.deptIds"
                check-strictly
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="员工状态">
              <el-select
                v-model="searchState.listSearch.userTenureStatus"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['UserTenureEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="变动类型">
              <el-select
                v-model="searchState.listSearch.changeType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['UserChangeTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="招聘渠道">
              <el-select
                v-model="searchState.listSearch.recruitType"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['RecruitTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="员工职务">
              <el-select
                v-model="searchState.listSearch.jobId"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['JobEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="用户状态">
              <el-select
                v-model="searchState.listSearch.userStatus"
                placeholder="请选择"
                filterable
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['UserStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="日期类型">
              <el-select
                v-model="searchState.listSearch.dateType"
                placeholder="请选择"
                filterable
                class="jy-mixin-select"
              >
                <el-option label="入职日期" value="rz" />
                <el-option label="离职日期" value="lz" />
                <el-option label="出生日期" value="cs" />
              </el-select>
              <el-date-picker
                v-model="searchState.listSearch.startDate"
                type="date"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择开始日期"
              />
              <el-date-picker
                v-model="searchState.listSearch.endDate"
                type="date"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                placeholder="请选择结束日期"
              />
            </QueryItem>
            <QueryItem label="身份证号">
              <el-input
                v-model.trim="searchState.listSearch.idCard"
                placeholder="请输入"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table
        border
        row-key="id"
        :data="archivesState.tableData"
        :max-height="archivesState.maxHeight"
      >
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template v-if="item.fieldName === 'jobNames'" #default="{ row }">
            {{
              row[item.fieldName] &&
              row[item.fieldName]
                .map(
                  (v) => `${v.jobType === 0 ? '主职务' : '兼职'}:${v.jobName}`,
                )
                .join(',')
            }}
          </template>
          <template v-else #default="{ row }">{{
            row[item.fieldName] || '-'
          }}</template>
        </el-table-column>
        <el-table-column
          label="操作"
          min-width="310"
          align="center"
          fixed="right"
        >
          <template #default="{ row }">
            <div class="operate-btn-wrap">
              <el-button
                v-auth="[row.butPcPerm, PERM.change]"
                link
                type="primary"
                @click="openDialog('changeDialog', row)"
              >
                变动
              </el-button>
              <el-button
                v-auth="[row.butPcPerm, PERM.change_log]"
                link
                type="primary"
                @click="openDialog('logDialog', row)"
              >
                日志
              </el-button>
              <el-button
                v-auth="[row.butPcPerm, PERM.edit]"
                link
                type="primary"
                @click="linkToEdit(row)"
              >
                编辑
              </el-button>
              <el-button
                v-auth="[row.butPcPerm, PERM.authorization_type]"
                link
                type="primary"
                @click="openAuthorizationDialog(row)"
              >
                授权需求类型
              </el-button>
              <el-dropdown trigger="click">
                <span class="el-dropdown-link">
                  更多
                  <IconifyIconOffline icon="arrow-right-s-line" />
                </span>
                <template #dropdown>
                  <el-dropdown-menu>
                    <el-dropdown-item
                      v-auth="[row.butPcPerm, PERM.rest_password]"
                      @click="handleResetPassword(row)"
                    >
                      重置密码
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-auth="[row.butPcPerm, PERM.LOCK]"
                      @click="handleLockUser(row)"
                    >
                      锁定
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-auth="[row.butPcPerm, PERM.UNLOCK]"
                      @click="handleUnLockUser(row)"
                    >
                      解锁
                    </el-dropdown-item>
                    <el-dropdown-item
                      v-auth="[row.butPcPerm, PERM.delete]"
                      @click="handleDeleteUser(row)"
                    >
                      删除
                    </el-dropdown-item>
                  </el-dropdown-menu>
                </template>
              </el-dropdown>
            </div>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>

    <!-- 新增&&编辑用户信息 -->
    <ArchivesDialog v-if="archivesDialogState.visible" />

    <!-- 日志 -->
    <LogDialog
      v-if="dialog[`logDialog`]"
      :id="dialog.row.id"
      @close="closeDialog('logDialog')"
    />

    <!-- 授权需求类型 -->
    <AuthorizationDialog
      v-if="authorizationDialogState.visible"
      :id="authorizationDialogState.id"
    />

    <!-- 人员变动 -->
    <ChangeDialog
      v-if="dialog[`changeDialog`]"
      :id="dialog.row.id"
      @close="closeDialog('changeDialog')"
      @submit="handleSubmitChangeDialog"
    />
  </div>
</template>

<style lang="scss" scoped>
.archives-container {
  .operate-btn-wrap {
    display: flex;
    align-items: center;

    .el-dropdown-link {
      cursor: pointer;
      color: var(--el-color-primary);
      display: flex;
      padding-left: 10px;
    }
  }
}
</style>
