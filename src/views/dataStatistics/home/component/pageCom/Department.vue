<!--
 * @Description: 部门负责人-首页
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-06 13:29:18
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 21:12:16
-->
<script setup lang="ts">
import TopCom from '@/views/dataStatistics/home/component/TopCom.vue'
import PillarLine from '@/views/dataStatistics/home/component/echarts/PillarLine.vue'
import RingEchart from '@/views/dataStatistics/home/component/echarts/RingEchart.vue'
import Liquidfill from '@/views/dataStatistics/home/component/echarts/Liquidfill.vue'
import Broker from '@/views/dataStatistics/home/component/table/Broker.vue'
import BrokerWI from '@/views/dataStatistics/home/component/table/BrokerWI.vue'
import Funnel from '@/views/dataStatistics/home/component/echarts/Funnel.vue'
import MaintainInfo from '@/views/dataStatistics/home/component/MaintainInfo.vue'
import IMTable from '@/views/dataStatistics/home/component/table/IMTable.vue'
import Business from '@/views/dataStatistics/home/component/echarts/Business.vue'
import useDepartment from '@/views/dataStatistics/home/hooks/useDepartment'
const { getDeptId, getHalfYear, state, monthHandel } = useDepartment()
</script>

<template>
  <div>
    <!-- 头部排名 -->
    <TopCom type="dept" @getDeptId="getDeptId" />
    <div class="module-1">
      <div class="echart-box-1">
        <!-- 近半年业绩（柱折图，饼图） -->
        <div class="box">
          <PillarLine :info="state.halfYear" />
        </div>
        <div class="box">
          <RingEchart @month-handel="monthHandel" :info="state.monthHalfYear" />
        </div>
      </div>
      <!-- 客源去化率 -->
      <div class="echart-box-2">
        <Liquidfill :customer-number="1023" />
      </div>
    </div>
    <!-- 经纪人转化率 -->
    <div class="module-3">
      <Broker :info="{ tableData: [{ name: 123 }] }" />
    </div>
    <div class="module-2-common">
      <!-- 经纪人工作量化WI -->
      <div class="cover">
        <BrokerWI :info="{ tableData: [{ name: 123 }] }" />
      </div>
      <!-- IM -->
      <div class="ranking">
        <IMTable :info="{ tableData: [{ name: 123 }] }" />
      </div>
    </div>
    <div class="module-2-common">
      <div class="ranking im-ranking">
        <Business />
      </div>
      <!-- 房源覆盖率 -->
      <div class="cover im-cover">
        <Funnel />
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
  </div>
</template>

<style lang="scss" scoped>
@import url('@/views/dataStatistics/home/component/style.scss');
</style>
