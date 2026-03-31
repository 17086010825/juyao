<!--
 * @Author: bowen
 * @Date: 2023-02-02 16:08:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 16:28:02
 * @Description: 办件进度
 * 节点枚举名DealHandleNodeStatusEnum
 * 2023/3/20 日枚举值
 * {code: 1, label: "未完成"}
 * {code: 2, label: "进行中"}
 * {code: 3, label: "已完成"}
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import SetPeopleModalVue from './components/SetPeopleModal.vue'
import ChoseTemplateModalVue from './components/ChoseTemplateModal.vue'
import CreateProcessNodeModalVue from './components/CreateProcessNodeModal.vue'

import * as api from '@/api/trade/secondHand/detail/progress'
import { PERM } from '@/directives/permission/Perm'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { useProgressStore } from '@/views/trade/secondHandHouseTrade/detail/store/useProgressStore'

import ProgressBgGreen from '@/assets/progress_green.webp'
import ProgressBgBlue from '@/assets/progress_blue.webp'
import ProgressBgGrey from '@/assets/progress_grey.webp'

const progressStore = useProgressStore()
const infoStore = useInfoStore()

const SetPeopleModal = reactive({
  visible: false,
  title: '',
  type: null,
})

// 选择模板
const ChoseTemplateModal = reactive({
  visible: false,
})
// 修改流程节点
const CreateProcessNodeModal = reactive({
  visible: false,
  type: 'edit',
  id: '',
  data: {},
})
/**
 * @description: 完成节点
 * @return {*}
 */
const handleComplete = (row) => {
  ElMessageBox.confirm('确定完成了此步骤吗？', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await api.complete(row)
      ElMessage({
        type: 'success',
        message: '操作成功!',
      })
      handleRefresh()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '操作取消!',
      })
    })
}
/**
 * @description: 设为无办件
 * @return {*}
 */
const handleSetNoCase = () => {
  ElMessageBox.confirm('确定把办件情况设置为无办件吗？', '设置为无办件', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      await api.setNoPaperwork({ dealId: infoStore.primaryId })
      ElMessage({
        type: 'success',
        message: '设置成功!',
      })
      handleRefresh()
    })
    .catch(() => {
      ElMessage({
        type: 'info',
        message: '取消设置!',
      })
    })
}

/**
 * @description: 刷新
 * @return {*}
 */
const handleRefresh = () => {
  infoStore.getInfo()
  progressStore.getList()
}

progressStore.getList()
</script>

<template>
  <div style="padding: 24px">
    <div>
      <el-row>
        <el-col :span="8" class="jy-flex-row">
          <div style="margin-right: 24px">
            产权专员:{{
              infoStore.primaryInfo.propertyRightUserName
                ? infoStore.primaryInfo.propertyRightUserDeptName +
                  '-' +
                  infoStore.primaryInfo.propertyRightUserName
                : '未设置'
            }}
          </div>
          <el-link
            v-auth="[progressStore.btnPerms, PERM.set_property_right_user]"
            type="primary"
            @click="
              () => {
                SetPeopleModal.visible = true
                SetPeopleModal.title = '设置产权专员'
                SetPeopleModal.type = 1
              }
            "
            >设置</el-link
          >
        </el-col>
        <el-col :span="12" class="jy-flex-row">
          <div style="margin-right: 24px">
            贷款专员:{{
              infoStore.primaryInfo.loansUserName
                ? infoStore.primaryInfo.loansUserDeptName +
                  '-' +
                  infoStore.primaryInfo.loansUserName
                : '未设置'
            }}
          </div>
          <el-link
            v-auth="[progressStore.btnPerms, PERM.set_loans_user]"
            type="primary"
            @click="
              () => {
                SetPeopleModal.visible = true
                SetPeopleModal.title = '设置贷款专员'
                SetPeopleModal.type = 2
              }
            "
            >设置</el-link
          >
        </el-col>
      </el-row>
      <el-divider />
    </div>
    <!-- 未启动办件状态 -->
    <div v-if="progressStore.statusData.handleStatus === 1" class="jy-flex-row">
      <el-button
        v-auth="[progressStore.btnPerms, PERM.to_start]"
        type="primary"
        @click="ChoseTemplateModal.visible = true"
      >
        启动办件
      </el-button>
      <el-button
        v-auth="[progressStore.btnPerms, PERM.set_no_paper_work]"
        @click="handleSetNoCase"
        >无办件</el-button
      >
    </div>
    <div v-else class="jy-align-center">
      <div>状态:{{ progressStore.statusData.handleStatusName }}</div>
      <el-divider direction="vertical" />
      <!-- 无办件状态 -->
      <template v-if="progressStore.statusData.handleStatus === 3">
        <el-button
          v-auth="[progressStore.btnPerms, PERM.to_start]"
          type="primary"
          @click="ChoseTemplateModal.visible = true"
        >
          重新启动办件
        </el-button>
      </template>
      <!-- 启动办件状态 -->
      <template v-if="progressStore.statusData.handleStatus === 2">
        <el-button
          v-auth="[progressStore.btnPerms, PERM.edit_flow]"
          type="primary"
          @click="
            () => {
              CreateProcessNodeModal.visible = true
              CreateProcessNodeModal.id = progressStore.list[0].flowTemplateId
              CreateProcessNodeModal.data = progressStore.list[0]
            }
          "
        >
          编辑流程
        </el-button>
        <el-button
          v-auth="[progressStore.btnPerms, PERM.set_no_paper_work]"
          style="margin-left: 24px"
          @click="handleSetNoCase"
        >
          改为无办件
        </el-button>
      </template>
    </div>
    <el-row :gutter="24" style="margin-top: 24px">
      <el-col
        v-for="item in progressStore.list"
        :key="item.id"
        :xs="24"
        :sm="12"
        :md="12"
        :lg="8"
        :xl="6"
        style="margin-bottom: 24px"
      >
        <div
          class="card"
          :style="{
            background: `url(${
              item.nodeStatus === 3
                ? ProgressBgGreen
                : item.nodeStatus === 2
                ? ProgressBgBlue
                : ProgressBgGrey
            })`,
          }"
        >
          <div
            class="number"
            :class="
              item.nodeStatus === 3
                ? 'green'
                : item.nodeStatus === 2
                ? 'blue'
                : 'grey'
            "
          >
            {{ '0' + item.ord }}
          </div>
          <div
            class="title"
            :class="
              item.nodeStatus === 3
                ? 'green'
                : item.nodeStatus === 2
                ? 'blue'
                : 'grey'
            "
          >
            {{ item.nodeName }}
          </div>
          <div class="text">计划完成时间:{{ item.scheduleTime }}</div>
          <div class="text">完成时间:{{ item.finishTime }}</div>
          <div class="text">操作人:{{ item.operatorUserName }}</div>
          <el-button
            v-if="item.nodeStatus === 2"
            class="complete_btn"
            plain
            color="#3370FF"
            @click="() => handleComplete(item)"
            >完成</el-button
          >
        </div>
      </el-col>
    </el-row>
    <SetPeopleModalVue
      :visible="SetPeopleModal.visible"
      :title="SetPeopleModal.title"
      :type="SetPeopleModal.type"
      @close="SetPeopleModal.visible = false"
    />
    <ChoseTemplateModalVue
      :visible="ChoseTemplateModal.visible"
      @close="ChoseTemplateModal.visible = false"
      @complete="handleRefresh"
    />
    <CreateProcessNodeModalVue
      :visible="CreateProcessNodeModal.visible"
      :type="CreateProcessNodeModal.type"
      :template-id="CreateProcessNodeModal.id"
      :data="CreateProcessNodeModal.data"
      @close="CreateProcessNodeModal.visible = false"
      @complete="handleRefresh"
    />
  </div>
</template>

<style lang="scss" scoped>
.card {
  position: relative;
  width: 320px;
  height: 160px;
  padding-left: 17px;
  padding-top: 37px;
  .number {
    position: absolute;
    right: 6px;
    top: -6px;
    user-select: none;
    font-size: 52px;
    font-family: Bahnschrift_Bold;
  }
  .green {
    color: #1fcf94;
  }
  .blue {
    color: #3370ff;
  }
  .grey {
    color: #b6babf;
  }
  .title {
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    // color: #2acf77;
  }
  .text {
    font-size: 12px;
    font-family: PingFangSC-Regular, PingFang SC;
    font-weight: 400;
    color: #b6babf;
    margin-top: 8px;
  }
  .complete_btn {
    position: absolute;
    bottom: 9px;
    right: 9px;
  }
}
</style>
