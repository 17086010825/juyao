<!--
 * @Description:买新房详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-10 15:55:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:03:28
-->
<script setup lang="ts">
import useLocation from '@/hook/useLocation'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import ProgressCard from '@/views/customer/source/management/component/newDetail/ProgressCard.vue'
import ProgressPartCard from '@/views/customer/source/management/component/ProgressPartCard.vue'
import DemandCard from '@/views/customer/source/management/component/newDetail/DemandCard.vue'
import RecommendCard from '@/views/customer/source/management/component/newDetail/RecommendCard.vue'
import OperatorCard from '@/views/customer/source/management/component/OperatorCard.vue'
import CustomerCard from '@/views/customer/source/management/component/CustomerCard.vue'
import OperatorLogCard from '@/views/customer/source/management/component/OperatorLogCard.vue'

const { params } = useLocation()
const { detailState, getCustomerDetail, getCustomerInfo, getCustomerLog } =
  useDetailStore()

// 需求id
const demandId = computed(() => {
  return detailState.demandId
})

// 客源id
const guestId = computed(() => {
  return params.guestId
})

// 是否是合作客详情转入的 0否1是
const isFromCooperate = computed(() => {
  return params.isFromCooperate === '1'
})

// 刷新详情
const getDetail = () => {
  getCustomerDetail(params.guestId)
  getCustomerInfo(params.guestId, 0)
  getCustomerLog(detailState.demandId)
}
</script>

<template>
  <div class="new-house-detail">
    <!-- 合作客-客源详情 -->
    <template v-if="isFromCooperate">
      <div class="left-box">
        <!-- 需求进展信息 -->
        <ProgressPartCard
          :status="
            detailState.activeDetail?.demandStatus === 1 ? '已成交' : '维护中'
          "
          :time="detailState.activeDetail?.createTime || '-'"
          :stage="detailState.activeDetail?.followStageTypeName || '-'"
        />
        <!-- 需求信息 -->
        <DemandCard
          :is-button-enable="false"
          :demand-id="demandId"
          :guest-id="guestId"
        />
      </div>
      <div class="right-box">
        <!-- 客源信息 -->
        <CustomerCard
          :is-button-enable="false"
          :guest-id="guestId"
          :demand-type="1"
        />
      </div>
    </template>
    <!-- 完整客源详情 -->
    <template v-else>
      <div class="left-box">
        <!-- 认购流程 -->
        <ProgressCard
          :demand-id="demandId"
          :guest-id="guestId"
          @submit="getDetail"
        />
        <!-- 需求信息 -->
        <DemandCard
          :demand-id="demandId"
          :guest-id="guestId"
          @submit="getDetail"
        />
        <!-- 推荐房源 -->
        <RecommendCard
          :demand-id="demandId"
          :guest-id="guestId"
          @submit="getDetail"
        />
      </div>
      <div class="right-box">
        <!-- 操作栏 -->
        <OperatorCard
          :guest-id="guestId"
          :demand-type="1"
          @submit="getDetail"
        />
        <!-- 客源信息 -->
        <CustomerCard
          :guest-id="guestId"
          :demand-type="1"
          @submit="getDetail"
        />
        <!-- 操作日志 -->
        <OperatorLogCard :guest-id="guestId" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.new-house-detail {
  display: flex;
  gap: 10px;

  .left-box {
    flex: 1;
    background: #fff;
  }

  .right-box {
    background: #fff;
    width: 24%;
    min-width: 300px;
    border-left: 1px solid #dbdee9;
    border-bottom: 1px solid #dbdee9;
  }
}
</style>
