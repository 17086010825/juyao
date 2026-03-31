<!--
 * @Description: 买新房需求进展信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-10 17:14:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 08:48:34
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import TextItem from '@/components/TextItem/TextItem.vue'
import ReportDialog from '@/views/customer/source/management/dialog/ReportDialog.vue'
import WriteFollowDialog from '@/views/customer/source/management/dialog/WriteFollowDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import { useMatchStore } from '@/views/customer/source/management/store/newDetail/useMatchStore'
import { useReportDialogStore } from '@/views/customer/source/management/store/newDetail/useReportDialogStore'
import { useRoute } from 'vue-router'
import useDialog from '@/hook/useDialog'
import useJump from '@/hook/useJump'

const route = useRoute()
const { jumpQuery, jumpMenu } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { detailState, getCustomerDetail } = useDetailStore()
const { reportDialog, openReportDialog } = useReportDialogStore()
const { matchState, getList } = useMatchStore()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})

const handleWriteFollowSubmit = () => {
  closeDialog('writeFollowDialog')
  // getCustomerDetail(props.guestId)
  emits('submit')
}

const handleSubmitReport = () => {
  closeDialog('reportDialog')
  // getCustomerDetail(props.guestId)
  emits('submit')
}

// 按钮权限
const butPerm = computed(() => {
  return detailState.activeDetail?.butPcPerm || []
})
</script>

<template>
  <div class="progress-card">
    <el-steps class="header">
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step is-active">1</span>
            <span class="icon-title">楼盘匹配</span>
          </div>
        </template>
        <template #title>
          <div class="title">根据需求匹配楼盘</div>
        </template>
        <template #description>
          <div class="description">
            <el-button v-auth="[butPerm, PERM.match_house]" type="primary" plain
              @click="jumpQuery('newMatch', { guestId, demandId })">匹配新楼盘</el-button>
          </div>
        </template>
      </el-step>
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="detailState.activeDetail?.reportCount > 0 ? 'is-active' : ''">2</span>
            <span class="icon-title" :class="detailState.activeDetail?.reportCount > 0 ? 'icon-title-strong' : ''">
              <span>报备楼盘</span>
              <span class="icon-title-number"><strong>{{ detailState.activeDetail?.reportCount || 0 }}</strong>个</span>
            </span>
          </div>
        </template>
        <template #title>
          <div class="title">向开发商报备看房</div>
        </template>
        <template #description>
          <div class="description">
            <el-button v-auth="[butPerm, PERM.task]" type="primary" plain
              @click="openDialog('reportDialog')">报备</el-button>
          </div>
        </template>
      </el-step>
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="detailState.activeDetail?.visitCount > 0 ? 'is-active' : ''">3</span>
            <span class="icon-title" :class="detailState.activeDetail?.visitCount > 0 ? 'icon-title-strong' : ''">
              <span>到访楼盘</span>
              <span class="icon-title-number"><strong>{{ detailState.activeDetail?.visitCount || 0 }}</strong>个</span>
            </span>
          </div>
        </template>
        <template #title>
          <div class="title">确定客户到场看房</div>
        </template>
        <template #description>
          <div class="description">
            <el-button v-auth="[butPerm, PERM.task_visit]" type="primary" plain
              @click="jumpMenu('sourceNewHouse', { demandId })">到访</el-button>
          </div>
        </template>
      </el-step>
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="detailState.activeDetail?.izHighlight ? 'is-active' : ''">4</span>
            <span class="icon-title">认购</span>
          </div>
        </template>
        <template #title>
          <div class="title">完成成交</div>
        </template>
        <template #description>
          <div class="description">
            <el-button v-auth="[butPerm, PERM.task_subscription]" type="primary" plain
              @click="jumpMenu('sourceNewHouse', { demandId })">认购</el-button>
          </div>
        </template>
      </el-step>
    </el-steps>

    <div class="content">
      <el-row class="row-wrap">
        <el-col :span="8">
          <text-item label="状态">{{ detailState.activeDetail?.demandStatus === 1 ? '已成交' : '维护中' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="委托时间">{{ detailState.activeDetail?.createTime || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="沟通阶段">{{ detailState.activeDetail?.followStageTypeName || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="最近维护时间">{{ detailState.activeDetail?.lastWorkTime || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="维护情况">{{ detailState.activeDetail?.lastMaintainDay }}天未维护</text-item>
        </el-col>
      </el-row>
    </div>
    <div class="footer">
      <el-button v-auth="[butPerm, PERM.follow]" type="primary" link class="jy-font-bold"
        @click="openDialog('writeFollowDialog', { guestId: guestId, demandId: props.demandId, demandType: 1 })">写跟进</el-button>
      <el-button v-auth="[butPerm, PERM.follow_list]" type="primary" link class="jy-font-bold"
        @click="jumpMenu('sourceFollow', { demandId })">查看跟进记录</el-button>
      <!-- TODO:缺后端标识 -->
      <el-button v-auth="[butPerm, PERM.task_list]" type="primary" link class="jy-font-bold"
        @click="jumpMenu('sourceNewHouse', { guestId, demandId })">新房业务记录</el-button>
    </div>

    <!-- 新房报备 -->
    <ReportDialog v-if="dialog[`reportDialog`]" type="demand-add" :guest-id="guestId" :demand-id="demandId"
      @close="closeDialog('reportDialog')" @submit="handleSubmitReport" />

    <!-- 写跟进 -->
    <WriteFollowDialog v-if="dialog[`writeFollowDialog`]" :guest-id="guestId" :demand-id="demandId"
      :demand-type="dialog.row.demandType" @close="closeDialog('writeFollowDialog')" @submit="handleWriteFollowSubmit" />
  </div>
</template>

<style lang="scss" scoped>
.progress-card {
  border-bottom: 1px solid #dbdee9;
  padding: 35px 20px 10px;

  .header {
    padding: 0px 14px 20px;

    .icon {
      display: flex;
      align-items: center;
      background: #fff;
      padding-right: 4px;

      .icon-step {
        &.is-active {
          background: #1aa259;
        }

        display: flex;
        align-items: center;
        justify-content: center;
        width: 30px;
        height: 30px;
        background: #b5bbc4;
        border-radius: 15px;
        color: #fff;
      }

      .icon-title {
        background: #fff;
        height: 30px;
        line-height: 30px;
        margin-left: 6px;
        color: #252525;
        font-size: 1rem;
        font-weight: bold;
      }

      .icon-title-strong {
        line-height: 10px;

        .icon-title-number strong {
          font-size: 2.4rem;
          font-weight: initial;
        }
      }
    }

    .title {
      color: #b6babf;
      font-size: 15px;
      font-weight: 400;
    }
  }

  .content {
    background: #f4f4f4;
    padding: 10px 25px 0;
    border: 1px solid #dbdee9;
    border-bottom: none;
  }

  .footer {
    background: #f4f4f4;
    display: flex;
    justify-content: flex-end;
    padding: 10px;
    border: 1px solid #dbdee9;
  }
}

:deep(.el-step__main) {
  padding-left: 35px;
}

:deep(.el-step__icon) {
  justify-content: flex-start;
}
</style>
