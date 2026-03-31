<!--
 * @Description: 简历池
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-24 16:49:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 10:01:43
-->
<script lang="ts" setup>
import useEnum from '@/hook/useEnum'
import { isLoading as loading } from '@/utils/http'
import AddEdit from '@/views/personnel/biographical/resumePool/dialog/AddEdit.vue'
import PhoneInfo from '@/views/personnel/biographical/resumePool/dialog/PhoneInfo.vue'
import VisitReturn from '@/views/personnel/biographical/resumePool/dialog/VisitReturn.vue'
import Invitation from '@/views/personnel/biographical/resumePool/dialog/Invitation.vue'
import Entry from '@/views/personnel/biographical/resumePool/dialog/Entry.vue'
import { PERM } from '@/directives/permission/Perm'

import { useResumePoolStore } from '@/views/personnel/biographical/resumePool/store/useResumePoolStore'

import useJump from '@/hook/useJump'

const { jumpQuery } = useJump()

const {
  poolState,
  page,
  handleIntervalChange,
  handleCurrentChange,
  sizeChange,
  onSearch,
  resetFun,
  deleteClick,
  getList,
  returnVisit,
  EditSubmit,
  dialog,
  openDialog,
  closeDialog,
  changeState,
} = useResumePoolStore()
const { initEnum, enumMap } = useEnum()
initEnum()
getList()
</script>
<template>
  <div class="resume-pool">
    <header>
      <span class="title">公共简历池</span>
      <!-- TODO：有图标 -->
      <span>标记表示：该员工曾入职本公司</span>
    </header>
    <TableBox
      :show-setting="false"
      :total="poolState.total"
      :current="page.current"
      :size="page.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <!-- TODO:addPermName需要对接 -->
        <QueryBox
          :has-add="true"
          addPermName="portApplyVerify:save"
          :has-more="true"
          @search="onSearch"
          @reset="resetFun"
          @add="openDialog('addEditDialog', { id: null })"
        >
          <template #show>
            <QueryItem label="姓名">
              <el-input
                v-model="poolState.searchParams.userNick"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="应聘岗位">
              <DeptSearch
                multiple
                ref="deptSearchRef"
                v-model="poolState.searchParams.deptList"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="评分">
              <el-select
                style="width: 100%"
                v-model="poolState.searchParams.grade"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['InterviewGradeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="状态">
              <el-select
                style="width: 100%"
                v-model="poolState.searchParams.status"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['ResumeStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="学历">
              <el-select
                style="width: 100%"
                v-model="poolState.searchParams.educationType"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in enumMap['education_type']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="年龄" label-width="70">
              <IntervalSearch
                :placeholder="poolState.searchParams.AGE"
                :enums="enumMap['ResumeAgeScreenEnum']"
                unit="岁"
                @change="handleIntervalChange($event, 'PRICE_SELL_TYPE')"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <el-table
          v-loading="loading"
          :data="poolState.tableData"
          :style="{ height: maxHeight + 'px' }"
        >
          <el-table-column type="index" width="80" label="序号" />
          <el-table-column prop="userNick" min-width="80" label="姓名">
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                @click="
                  jumpQuery('resumePool', { id: row.id, version: row.version })
                "
              >
                {{ row.userNick }}
              </el-button>
            </template>
          </el-table-column>
          <el-table-column prop="jobNames" min-width="140" label="应聘岗位" />
          <el-table-column prop="status" min-width="80" label="状态">
            <template #default="{ row }">
              <span v-if="row.status === 2">已入职</span>
              <el-switch
                v-else
                v-model="row.status"
                inline-prompt
                active-text="正常"
                inactive-text="失效"
                :active-value="0"
                :inactive-value="1"
                @change="changeState(row)"
              />
            </template>
          </el-table-column>
          <el-table-column prop="grade" width="80" label="评分">
            <template #default="{ row }">
              <el-rate
                v-model="row.rate"
                disabled
                show-score
                text-color="#ff9900"
                score-template="{value} points"
              />
            </template>
          </el-table-column>
          <el-table-column prop="name" min-width="120" label="薪资">
            <template #default="{ row }">
              {{ row.hopeSalaryMin }}-{{ row.hopeSalaryMax }}
            </template>
          </el-table-column>
          <el-table-column min-width="80" label="性别">
            <template #default="{ row }">
              {{
                enumMap['UserSexEnum']?.find((i) => i.code === row.userSex)
                  ?.label
              }}
            </template>
          </el-table-column>
          <el-table-column prop="name" min-width="80" label="年龄" />
          <el-table-column prop="name" min-width="100" label="学历" />
          <el-table-column prop="name" min-width="100" label="工作经验" />
          <el-table-column prop="name" min-width="80" label="回访次数" />
          <el-table-column prop="name" min-width="180" label="最新回访时间" />
          <el-table-column
            prop="name"
            width="120"
            label="最新回访内容"
            show-overflow-tooltip
          />
          <el-table-column prop="createByName" width="120" label="创建人" />
          <el-table-column prop="createDeptName" width="120" label="创建部门" />
          <el-table-column prop="createTime" width="180" label="创建时间" />
          <el-table-column
            fixed="right"
            min-width="250"
            align="left"
            label="操作"
          >
            <template #default="{ row }">
              <el-button
                link
                type="primary"
                v-auth="[row.butPcPerm, PERM.edit]"
                @click="
                  openDialog('addEditDialog', {
                    id: row.id.toString(),
                    version: row.version,
                  })
                "
                >编辑</el-button
              >
              <el-button
                link
                type="primary"
                v-auth="[row.butPcPerm, PERM.pool_view_liaison]"
                @click="
                  openDialog('PhoneInfoDialog', { id: row.id.toString() })
                "
                >查看联系方式</el-button
              >
              <el-button
                link
                type="primary"
                v-auth="[row.butPcPerm, PERM.pool_write_follow]"
                @click="
                  openDialog('VisitReturnDialog', {
                    id: row.id.toString(),
                    version: row.version,
                  })
                "
                >回访</el-button
              >
              <el-button
                link
                type="primary"
                v-auth="[row.butPcPerm, PERM.pool_invite_interview]"
                @click="
                  openDialog('InvitationDialog', { id: row.id.toString() })
                "
                >邀请面试</el-button
              >
              <el-button
                link
                v-auth="[row.butPcPerm, PERM.pool_entry]"
                type="primary"
                @click="openDialog('EntryDialog', { id: row.id.toString() })"
                >办理入职</el-button
              >
              <el-button
                link
                type="primary"
                v-auth="[row.butPcPerm, PERM.delete]"
                @click="deleteClick(row)"
                >删除</el-button
              >
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增，编辑 -->
    <AddEdit
      v-if="dialog['addEditDialog']"
      :id="dialog.row.id"
      :version="dialog.row.version"
      @on-cancel="closeDialog('addEditDialog')"
      @refresh="getList"
      @on-submit="EditSubmit"
    />
    <!-- 查看联系方式 -->
    <PhoneInfo
      v-if="dialog['PhoneInfoDialog']"
      :id="dialog.row.id"
      @on-cancel="closeDialog('PhoneInfoDialog')"
    />
    <!-- 回访 -->
    <VisitReturn
      v-if="dialog['VisitReturnDialog']"
      :id="dialog.row.id"
      type="pool"
      @on-cancel="closeDialog('VisitReturnDialog')"
      @on-submit="returnVisit"
    />
    <!-- 邀请面试 -->
    <Invitation
      v-if="dialog['InvitationDialog']"
      :id="dialog.row.id"
      :version="dialog.row.version"
      @on-cancel="closeDialog('InvitationDialog')"
      @refresh="getList"
    />
    <!-- 办理入职 -->
    <Entry
      :showUserStatus="true"
      v-if="dialog['EntryDialog']"
      :resume-id="dialog.row.id"
      @biographical="closeDialog('EntryDialog'), getList"
      @on-cancel="closeDialog('EntryDialog')"
    />
  </div>
</template>
<style lang="scss" scoped>
header {
  margin: 10px 0;
  .title {
    font-size: 16px;
    font-weight: bold;
    margin-right: 10px;
  }
}
</style>
