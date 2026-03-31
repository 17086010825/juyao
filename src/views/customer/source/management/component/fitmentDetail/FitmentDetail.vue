<!--
 * @Description: 装修客源详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 10:01:27
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-15 10:17:10
-->
<script setup lang="ts">
import useLocation from '@/hook/useLocation'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'
import ProgressCard from '@/views/customer/source/management/component/fitmentDetail/ProgressCard.vue'
import ProgressPartCard from '@/views/customer/source/management/component/ProgressPartCard.vue'
import DemandCard from '@/views/customer/source/management/component/fitmentDetail/DemandCard.vue'
import OperatorLogCard from '@/views/customer/source/management/component/OperatorLogCard.vue'
import OperatorCard from '@/views/customer/source/management/component/OperatorCard.vue'
import CustomerCard from '@/views/customer/source/management/component/CustomerCard.vue'

const { params } = useLocation()
const { detailState, getCustomerDetail, getCustomerInfo } = useDetailStore()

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

const getDetail = () => {
  getCustomerDetail(params.guestId)
  getCustomerInfo(params.guestId, 0)
}
</script>

<template>
  <div class="financial-house-detail">
    <!-- 合作客-客源详情 -->
    <template v-if="isFromCooperate">
      <div class="left-box">
        <!-- 需求进展信息 -->
        <ProgressPartCard status="维护中" time="2022-12-12" stage="首次报备" />
        <!-- 需求信息 -->
        <DemandCard :demand-id="demandId" :guest-id="guestId" @submit="getDetail" />
      </div>
      <div class="right-box">
        <!-- 客源信息  -->
        <CustomerCard :guest-id="guestId" :demand-type="5" />
      </div>
    </template>
    <!-- 完整客源详情 -->
    <template v-else>
      <div class="left-box">
        <!-- 需求进展流程 -->
        <ProgressCard :demand-id="demandId" :guest-id="guestId" />
        <!-- 需求信息 -->
        <DemandCard :demand-id="demandId" :guest-id="guestId" @submit="getDetail" />
        <!-- 操作日志 -->
        <OperatorLogCard :demand-id="demandId" />
      </div>
      <div class="right-box">
        <!-- 操作栏 -->
        <OperatorCard :guest-id="guestId" :demand-type="5" @submit="getDetail" />
        <!-- 客源信息  -->
        <CustomerCard :guest-id="guestId" :demand-type="5" @submit="getDetail" />
      </div>
    </template>
  </div>
</template>

<style lang="scss" scoped>
.financial-house-detail {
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
  }
  :deep(.financial-basic-card) {
    height: inherit !important;
    padding-bottom: 21px;
  }
  :deep(.operator-log-card) {
    height: inherit !important;
  }
}
</style>
