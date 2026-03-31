<!--
 * @Description: 管理员权限
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 18:06:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-10 10:18:41
-->
<script setup lang="ts">
import TopCom from '@/views/dataStatistics/home/component/TopCom.vue'
import PillarLine from '@/views/dataStatistics/home/component/echarts/PillarLine.vue'
import RingEchart from '@/views/dataStatistics/home/component/echarts/RingEchart.vue'
import Liquidfill from '@/views/dataStatistics/home/component/echarts/Liquidfill.vue'
import BroadwisePillar from '@/views/dataStatistics/home/component/echarts/BroadwisePillar.vue'
import Funnel from '@/views/dataStatistics/home/component/echarts/Funnel.vue'
import RankLists from '@/views/dataStatistics/home/dialog/RankLists.vue'
import HotMap from '@/views/dataStatistics/home/component/echarts/HotMap.vue'
import MaintainInfo from '@/views/dataStatistics/home/component\/MaintainInfo.vue'
import useJump from '@/hook/useJump'
import useDialog from '@/hook/useDialog'
const { dialog, openDialog, closeDialog } = useDialog()
const { jumpQuery } = useJump()

const monthHandel = (month) => {
  // 月份搜索
  console.log('🚀 ~ file: Administrators.vue:14 ~ monthHandel ~ value:', month)
}
</script>

<template>
  <div>
    <!-- 头部排名 -->
    <TopCom />
    <div class="module-1">
      <div class="echart-box-1">
        <!-- 近半年业绩（柱折图，饼图） -->
        <div class="box">
          <PillarLine />
        </div>
        <div class="box">
          <RingEchart @month-handel="monthHandel" />
        </div>
      </div>
      <!-- 客源去化率 -->
      <div class="echart-box-2">
        <Liquidfill :customer-number="1023" />
      </div>
    </div>
    <div class="module-2-common">
      <!-- 房源覆盖率 -->
      <div class="cover">
        <Funnel />
      </div>
      <!-- 战区业绩排行榜 -->
      <div class="ranking">
        <BroadwisePillar
          title="战区业绩排行榜"
          id-name="warZone"
          @handelRank="openDialog('RankLists', { type: 'warZone' })"
        />
      </div>
    </div>
    <div class="module-2-common">
      <!-- 门店业绩排行榜 -->
      <div class="cover">
        <BroadwisePillar
          title="门店业绩排行榜"
          id-name="shop"
          @handelRank="openDialog('RankLists', { type: 'shop' })"
        />
      </div>
      <!-- 交易热点图 -->
      <div class="ranking">
        <HotMap id-name="hot" @handelRank="jumpQuery('hotMapDetail', {})" />
      </div>
    </div>
    <!-- 房源维护信息 -->
    <div class="module-3">
      <MaintainInfo
        :total="4564"
        :info="{
          imgPrecent: 35,
          imgSet: 123,
          VRPrecent: 50,
          VRSet: 456,
          keyPrecent: 25,
          keySet: 56,
          lookPrecent: 45,
          lookSet: 89,
          goodPrecent: 82,
          goodSet: 184,
        }"
      />
    </div>
    <!-- 查看完整排行榜 -->
    <RankLists
      v-if="dialog[`RankLists`]"
      :type="dialog.row.type"
      @on-cancel="closeDialog('RankLists')"
    />
  </div>
</template>

<style lang="scss" scoped>
@import url('@/views/dataStatistics/home/component/style.scss');
</style>
