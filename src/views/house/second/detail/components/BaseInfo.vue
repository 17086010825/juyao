<!--
 * @Description: 基本信息
 * @Date: 2023-01-10 15:29:50
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 15:02:05
 * @FilePath: \juyao-business\src\views\house\second\detail\components\BaseInfo.vue
-->
<script lang="ts" setup>
import * as api from '@/api/house/second/detail'
import InfoTop from '@/views/house/second/detail/components/BaseInfoClip/InfoTop.vue'
import HouseDetailResidence from '@/views/house/second/detail/components/houseDetail/HouseDetailResidence.vue'
import HouseDetilShop from '@/views/house/second/detail/components/houseDetail/HouseDetilShop.vue'
import HouseDetailApart from './houseDetail/HouseDetailParking.vue'
import HouseDetailOffice from '@/views/house/second/detail/components/houseDetail/HouseDetailOffice.vue'
import HouseDetailVilla from '@/views/house/second/detail/components/houseDetail/HouseDetailVilla.vue'
import HouseStaffCard from '@/views/house/second/detail/components/BaseInfoClip/HouseStaffCard.vue'
import HouseFollowCard from '@/views/house/second/detail/components/BaseInfoClip/HouseFollowCard.vue'
import { useSecondDetailStore } from '../store/useSecondDetailStore'

const { detailState, queryDetails } = useSecondDetailStore()

const props = defineProps({
  id: String, //房源id
})
const emit = defineEmits(['goFollowTab'])
const state = reactive({
  followList: [], //跟进列表
  brokerList: [], //相关经纪人列表
})

/* 获取最近跟进 */
const getFollowLit = () => {
  api.queryLatelyFollows(props.id, { quantity: 10 }).then((res) => {
    state.followList = res.data || []
  })
}
// 获取经纪人模块列表
const getBrokers = async () => {
  const res = await api.queryBrokers(props.id)
  state.brokerList = res.data
}
queryDetails(props.id)
getFollowLit()
getBrokers()
</script>
<template>
  <div class="base-info">
    <div class="left">
      <!-- 房源基本信息 -->
      <InfoTop :detail-data="detailState.detailData" />
      <!-- 1:住宅，2:别墅，3:公寓，4:商铺，5:写字楼，8:车位 -->
      <!-- 住宅 -->
      <HouseDetailResidence v-if="detailState.detailData.purpose === 1" :detail-data="detailState.detailData" />
      <!-- 商铺 -->
      <HouseDetilShop v-if="detailState.detailData.purpose === 4" :detail-data="detailState.detailData" />
      <!-- 公寓 -->
      <HouseDetailApart v-if="detailState.detailData.purpose === 3" :detail-data="detailState.detailData" />
      <!-- 写字楼 -->
      <HouseDetailOffice v-if="detailState.detailData.purpose === 5" :detail-data="detailState.detailData" />
      <!-- 别墅 -->
      <HouseDetailVilla v-if="detailState.detailData.purpose === 2" :detail-data="detailState.detailData" />
      <!-- 房源跟进 -->
      <HouseFollowCard :follow-list="state.followList" @goFollowTab="emit('goFollowTab')" />
    </div>
    <div class="right">
      <!-- 相关经纪人 -->
      <HouseStaffCard
        :detail-data="detailState.detailData"
        :broker-list="state.brokerList"
        @refresh="queryDetails(props.id), getBrokers()"
      />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.base-info {
  display: flex;
  justify-content: space-between;
  .left {
    width: 76%;
  }
  .right {
    width: 24%;
    min-width: 300px;
    border-left: 1px solid #dbdee9;
    border-bottom: 1px solid #dbdee9;
  }
}
:deep(.el-tabs__content) {
  padding: 0;
}
</style>
