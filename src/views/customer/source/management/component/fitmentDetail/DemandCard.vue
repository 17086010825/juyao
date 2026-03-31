<!--
 * @Description: 装修需求信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 10:05:16
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-16 16:51:43
-->
<script setup lang="ts">
import TextItem from '@/components/TextItem/TextItem.vue'
import useDialog from '@/hook/useDialog'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import WriteFollowDialog from '@/views/customer/source/management/dialog/WriteFollowDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import useJump from '@/hook/useJump'

const { jumpMenu } = useJump()
const { detailState, getCustomerDetail } = useDetailStore()
const props = defineProps({
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
})
const basicData = computed(() => {
  return detailState.activeDetail || {}
})
const emits = defineEmits(['close', 'submit'])
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
</script>

<template>
  <div class="financial-basic-card">
    <div class="header">
      <div class="header-left">
        <div v-if="basicData.isUrgent" class="header-left-icon">急</div>
        <div class="header-left-content">
          <div class="content-wrap">
            <span>预算:</span>
            <span class="content-wrap-number">{{ basicData.priceMin || '-' }}-{{ basicData.priceMax || '-' }}元</span>
            <el-rate
              class="rate-wrap"
              :model-value="basicData.demandLevel"
              :max="3"
              disabled
              size="large"
              text-color="#ff9900"
              disabled-void-color="#B6BABF"
            />
          </div>
        </div>
      </div>
      <div class="header-right">
        <!-- TODO: 成交需求？ -->
        <el-button type="primary" link class="jy-font-bold">成交</el-button>
        <el-button type="primary" link class="jy-font-bold" @click="openDialog('writeFollowDialog')">写跟进</el-button>
        <el-button type="primary" link class="jy-font-bold" @click="jumpMenu('sourceFollow', { guestId, demandId })"
          >查看跟进记录</el-button
        >
        <el-button type="primary" link class="jy-font-bold" @click="openDialog('customerDialog')">编辑</el-button>
      </div>
    </div>
    <div class="content">
      <el-row class="content-item">
        <el-col :span="24">
          <text-item label="面积">{{ basicData.decorateArea || '-' }}</text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="风格">{{ basicData.decorCustomerStyleName || '-' }}</text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="地址">{{ basicData.address || '-' }}</text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="备注">{{ basicData.remark || '-' }}</text-item>
        </el-col>
      </el-row>
    </div>

    <!-- 写跟进 -->
    <WriteFollowDialog
      v-if="dialog['writeFollowDialog']"
      :guest-id="guestId"
      :demand-id="props.demandId"
      @close="closeDialog('writeFollowDialog')"
      @submit="handleDialogSubmit('writeFollowDialog', emits)"
    />

    <!-- 新增&编辑客源需求信息 -->
    <CustomerDialog
      v-if="dialog['customerDialog']"
      type="edit-demand"
      :demand-id="demandId"
      :demand-type="basicData.demandType"
      @close="closeDialog('customerDialog')"
      @submit="handleDialogSubmit('customerDialog', emits)"
    />
  </div>
</template>

<style lang="scss" scoped>
.financial-basic-card {
  height: 289px;
  .header {
    padding: 20px 20px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-bottom: 1px solid #eaebf0;
    .header-left {
      display: flex;
      align-items: center;
      gap: 16px;
      .header-left-icon {
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 24px;
        transform: rotate(-35deg);
        width: 64px;
        height: 64px;
        border: 6px double #ffbc43;
        border-radius: 32px;
        font-weight: bold;
        color: #ffbc43;
      }
      .header-left-content {
        .content-wrap {
          display: flex;
          align-items: baseline;
          .content-wrap-number {
            font-size: 24px;
            font-weight: 500;
            padding-right: 24px;
          }
          .rate-wrap {
            padding-right: 12px;
          }
          .score-wrap {
            color: #1aa259;
            padding-right: 12px;
          }
          .question-icon {
            color: #f39700;
            font-size: 18px;
          }
        }
      }
    }
  }
  .content {
    padding: 20px 20px 10px;
    .content-item {
      padding-left: 24px;
    }
  }
  :deep(.text-item .label) {
    min-width: inherit !important;
  }
}
</style>
