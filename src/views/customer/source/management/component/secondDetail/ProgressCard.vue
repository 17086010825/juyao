<!--
 * @Description: 买二手需求进展信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-24 14:08:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-17 09:07:40
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import useDialog from '@/hook/useDialog'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import WriteSecondBookedDialog from '@/views/customer/source/management/dialog/WriteSecondBookedDialog.vue'
import WriteSecondTakeDialog from '@/views/customer/source/management/dialog/WriteSecondTakeDialog.vue'
import WriteFollowDialog from '@/views/customer/source/management/dialog/WriteFollowDialog.vue'
import FollowRecordDialog from '@/views/customer/source/follow/dialog/FollowRecordDialog.vue'
import useJump from '@/hook/useJump'

const { jumpQuery, jumpMenu } = useJump()
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { detailState } = useDetailStore()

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

// 写跟进成功回调
const handleSubmitWriteFollow = () => {
  closeDialog('writeFollowDialog')
  emits('submit')
}

const basicData = computed(() => {
  return detailState.activeDetail || {}
})

// 客源信息
const guestInfo = computed(() => {
  return detailState.guestInfo || {}
})

// 客源电话
const guestTel = computed(() => {
  const guestTels = (detailState.guestInfo || {}).guestTel || []
  return guestTels[0]?.guestTel || '-'
})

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
            <el-button
              v-auth="[butPerm, PERM.match_house]"
              type="primary"
              plain
              @click="jumpQuery('secondMatch', { guestId, demandId })"
              >匹配房源</el-button
            >
          </div>
        </template>
      </el-step>
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="basicData.lookCount > 0 ? 'is-active' : ''">2</span>
            <span class="icon-title" :class="basicData.lookCount > 0 ? 'icon-title-strong' : ''">
              <span>约看</span>
              <span class="icon-title-number">
                <strong>{{ basicData.lookCount || '' }}</strong
                >个</span
              >
            </span>
          </div>
        </template>
        <template #title>
          <div class="title">与房主预约看房时间</div>
        </template>
        <template #description>
          <div class="description">
            <el-button
              v-auth="[butPerm, PERM.look_house]"
              type="primary"
              plain
              @click="openDialog('writeSecondBookedDialog')"
              >录约看</el-button
            >
          </div>
        </template>
      </el-step>
      <el-step>
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="basicData.takeLookCount > 0 ? 'is-active' : ''">3</span>
            <span class="icon-title" :class="basicData.takeLookCount > 0 ? 'icon-title-strong' : ''">
              <span>带看</span>
              <span class="icon-title-number"
                ><strong>{{ basicData.takeLookCount || '0' }}</strong
                >个</span
              >
            </span>
          </div>
        </template>
        <template #title>
          <div class="title">带领客户看房</div>
        </template>
        <template #description>
          <div class="description">
            <el-button
              v-auth="[butPerm, PERM.take_look_house]"
              type="primary"
              plain
              @click="openDialog('writeSecondTakeDialog')"
              >录带看</el-button
            >
          </div>
        </template>
      </el-step>
      <el-step>
        <!-- TODO:需求未知！！！！ 等二手 -->
        <template #icon>
          <div class="icon">
            <span class="icon-step" :class="1 === 2 ? 'is-active' : ''">4</span>
            <span class="icon-title">签订合同</span>
          </div>
        </template>
        <template #title>
          <div class="title">已经完成了</div>
        </template>
        <template #description>
          <div class="description">
            <el-button v-auth="[butPerm, PERM.deal_house]" type="primary" plain>成交</el-button>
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
          <text-item label="沟通阶段">{{ basicData.followStageTypeName || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="最近维护时间">{{ basicData.lookHouseTime || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="维护情况">{{ basicData.lastMaintainDay }}天未维护</text-item>
        </el-col>
      </el-row>
    </div>
    <div class="footer">
      <el-button
        v-auth="[butPerm, PERM.follow]"
        type="primary"
        link
        class="jy-font-bold"
        @click="openDialog('writeFollowDialog')"
        >写跟进</el-button
      >
      <el-button
        v-auth="[butPerm, PERM.follow_list]"
        type="primary"
        link
        class="jy-font-bold"
        @click="jumpMenu('sourceFollow', { demandId })"
        >查看跟进记录</el-button
      >
      <el-button
        v-auth="[butPerm, PERM.look_list]"
        type="primary"
        link
        class="jy-font-bold"
        @click="jumpMenu('sourceBooked', { demandId, tab: 'TabSecond' })"
        >查看约看记录</el-button
      >
      <el-button
        v-auth="[butPerm, PERM.take_look_list]"
        type="primary"
        link
        class="jy-font-bold"
        @click="jumpMenu('sourceTake', { demandId, tab: 'TabSecond' })"
        >查看带看记录</el-button
      >
    </div>

    <!-- 录约看 -->
    <WriteSecondBookedDialog
      v-if="dialog['writeSecondBookedDialog']"
      :guest-id="guestId"
      :guest-name="guestInfo.guestName"
      :guest-tel="guestTel"
      :demand-id="demandId"
      @close="closeDialog('writeSecondBookedDialog')"
      @submit="handleDialogSubmit('writeSecondBookedDialog', emits)"
    />

    <!-- 录带看 -->
    <WriteSecondTakeDialog
      v-if="dialog['writeSecondTakeDialog']"
      :guest-id="guestId"
      :demand-id="demandId"
      :guest-tel="guestTel"
      :guest-name="guestInfo.guestName"
      @close="closeDialog('writeSecondTakeDialog')"
      @submit="handleDialogSubmit('writeSecondTakeDialog', emits)"
    />

    <!-- 写跟进 -->
    <WriteFollowDialog
      v-if="dialog['writeFollowDialog']"
      :guest-id="guestId"
      :demand-id="demandId"
      :demand-type="2"
      @close="closeDialog('writeFollowDialog')"
      @submit="handleSubmitWriteFollow"
    />

    <!-- 查看跟进记录 -->
    <FollowRecordDialog
      v-if="dialog['followRecordDialog']"
      :guest-id="guestId"
      :demand-id="demandId"
      @close="closeDialog('followRecordDialog')"
    />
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
