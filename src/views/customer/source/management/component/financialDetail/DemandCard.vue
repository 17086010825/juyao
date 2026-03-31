<!--
 * @Description: 金融需求信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 16:17:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 11:11:37
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import TextItem from '@/components/TextItem/TextItem.vue'
import useDialog from '@/hook/useDialog'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import WriteFollowDialog from '@/views/customer/source/management/dialog/WriteFollowDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import useJump from '@/hook/useJump'

const { jumpMenu } = useJump()
const props = defineProps({
  // 是否可操作按钮
  isButtonEnable: {
    type: Boolean,
    default: true,
  },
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
const { detailState, getCustomerDetail } = useDetailStore()
const emits = defineEmits(['close', 'submit'])
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()

const basicData = computed(() => {
  return detailState.activeDetail || {}
})

// 按钮权限
const butPerm = computed(() => {
  return detailState.activeDetail?.butPcPerm || []
})
</script>

<template>
  <div class="financial-basic-card">
    <div class="header">
      <div class="header-left">
        <div v-if="basicData.isUrgent" class="header-left-icon">急</div>
        <div class="header-left-content">
          <div class="content-wrap">
            <span>贷款金额：</span>
            <span class="content-wrap-number">{{ basicData.financeLoanPrice || '-' }}万元</span>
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
        <!-- 合作客跳转来的不展示按钮 -->
        <el-button
          v-if="props.isButtonEnable"
          v-auth="[butPerm, PERM.deal_house]"
          type="primary"
          link
          class="jy-font-bold"
          @click="openDialog('customerDialog')"
          >成交</el-button
        >
        <el-button
          v-if="props.isButtonEnable"
          v-auth="[butPerm, PERM.follow]"
          type="primary"
          link
          class="jy-font-bold"
          @click="openDialog('writeFollowDialog')"
          >写跟进</el-button
        >
        <el-button
          v-if="props.isButtonEnable"
          v-auth="[butPerm, PERM.follow_list]"
          type="primary"
          link
          class="jy-font-bold"
          @click="jumpMenu('sourceFollow', { demandId })"
          >查看跟进记录</el-button
        >
        <el-button
          v-if="props.isButtonEnable"
          v-auth="[butPerm, PERM.edit]"
          type="primary"
          link
          class="jy-font-bold"
          @click="openDialog('customerDialog')"
          >编辑</el-button
        >
      </div>
    </div>
    <div class="content">
      <el-row class="content-item">
        <el-col :span="24">
          <text-item label="贷款周期">
            <span>{{ basicData.financeLoanTermName || '-' }}</span>
          </text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="贷款类型">{{ basicData.financeLoanTypeName || '-' }}</text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="客户资产">{{ basicData.financeCustomerAssets || '-' }}</text-item>
        </el-col>
      </el-row>
      <el-row class="content-item">
        <el-col :span="24">
          <text-item label="客户负债">{{ basicData.financeCustomerLiabilities || '-' }}</text-item>
        </el-col>
        <el-col :span="24">
          <text-item label="客户征信">{{ basicData.financeCustomerReputation || '-' }}</text-item>
        </el-col>
      </el-row>
      <el-row class="content-item">
        <el-col :span="24">
          <text-item label="备注">{{ basicData.remark || '-' }}</text-item>
        </el-col>
      </el-row>
    </div>

    <!-- 写跟进 -->
    <WriteFollowDialog
      v-if="dialog['writeFollowDialog']"
      :guest-id="guestId"
      :demand-id="demandId"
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
