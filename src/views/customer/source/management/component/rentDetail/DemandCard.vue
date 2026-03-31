<!--
 * @Description: 租房-需求信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 13:24:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 10:45:08
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import TextItem from '@/components/TextItem/TextItem.vue'
import CustomerDialog from '@/views/customer/source/management/dialog/CustomerDialog.vue'
import useDialog from '@/hook/useDialog'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const { detailState, getCustomerDetail } = useDetailStore()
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
  <div class="rent-basic-card">
    <div class="header">
      <div class="header-left">
        <div v-if="basicData.isUrgent" class="header-left-icon">急</div>
        <div class="header-left-content">
          <div class="content-wrap">
            <span class="content-wrap-number"
              >{{ basicData.priceMin || '-' }}-{{ basicData.priceMax || '-' }}元/月</span
            >
            <el-rate
              class="rate-wrap"
              :model-value="basicData.demandLevel"
              :max="3"
              disabled
              size="large"
              text-color="#ff9900"
              disabled-void-color="#B6BABF"
            />
            <span
              >客源分 : <span class="score-wrap">{{ basicData.demandScore || '-' }}</span></span
            >
            <IconifyIconOffline icon="question-line" class="question-icon" />
          </div>
          <div class="content-wrap">
            <span>{{ basicData.areaMin || '-' }}-{{ basicData.areaMax || '-' }}㎡</span>
            <el-divider direction="vertical" />
            <span>{{ basicData.room || '-' }}室</span>
            <el-divider direction="vertical" />
            <span>{{ basicData.showData || '-' }}</span>
          </div>
        </div>
      </div>
      <div class="header-right">
        <!-- 合作客跳转来的不展示按钮 -->
        <!-- 1:买新房 2:买二手 3:租房 4:金融 5:装修 -->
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
        <el-col :span="8">
          <text-item label="付款周期">{{ basicData.leasePayCycleName || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="用途">{{ basicData.purposeName || '-' }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="配套">{{ basicData.leaseFacilitiesName || '-' }}</text-item>
        </el-col>
      </el-row>
      <el-row class="content-item">
        <el-col :span="8">
          <text-item label="楼层">{{ basicData.floorMin }} / {{ basicData.floorMax }}</text-item>
        </el-col>
        <el-col :span="8">
          <text-item label="朝向">{{ basicData.orientationName || '-' }}</text-item>
        </el-col>
      </el-row>
      <el-row class="content-item">
        <el-col :span="24">
          <text-item label="备注">{{ basicData.remark || '-' }}</text-item>
        </el-col>
      </el-row>
    </div>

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
.rent-basic-card {
  height: 289px;
  .header {
    padding: 20px 20px;
    display: flex;
    align-items: self-end;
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
          align-items: center;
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
    // border-bottom: 1px solid #eaebf0;
    .content-item {
      padding-left: 24px;
    }
  }
  :deep(.text-item .label) {
    min-width: inherit !important;
  }
}
</style>
