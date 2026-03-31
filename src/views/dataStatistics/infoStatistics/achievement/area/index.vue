<!--
 * @Description: 区域型业绩
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-11 20:26:20
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/infoStatistics/achievement/area/component/WarZone.vue'
import Clan from '@/views/dataStatistics/infoStatistics/achievement/area/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/infoStatistics/achievement/area/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/infoStatistics/achievement/area/component/Personal.vue'
import { useIndexStore } from '@/views/dataStatistics/infoStatistics/achievement/area/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">区域型业绩</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">区域性业绩：统计应收业绩</div>
        <div class="count">
          <div class="achiev">应收业绩：</div>
          <div>
            <div>应收业绩 = 应收金额 - 退款单 - 成本单</div>
            <div>退款单：审核已通过的退款单，包含已收款退款和未收款退款</div>
            <div>成本单：审核已通过的成本项目单</div>
          </div>
        </div>
        <div class="annotate">
          *注：战区与家族模块的一级部门统计下属部门业绩的总数，二级及以下部门统计部
        </div>
        <div class="hover-title-2">同比：（本期数－同期数）÷ 同期数×100%</div>
        <div class="annotate">
          * 注：统计日期选择月份时，计算同比数值；选择年份/日期时不计算数值
        </div>
        <div class="hover-title-2">环比：（本期数－上期数）÷ 上期数×100%</div>
        <div class="annotate">
          * 注：统计日期选择月份/年份时，计算同比数值；选择日期时不计算数值
        </div>
        <div class="hover-title-2">
          部门数量：当前时间节点，下属部门的总数量
        </div>
        <div class="hover-title-2">
          人员数量：当前时间节点，各部门人员的总数量
        </div>
        <div class="hover-title-2">
          店均业绩 ：店均业绩 = 业绩 / 部门数量 * 100%
        </div>
        <div class="annotate">
          * 注：人员数量是取当前时间节点的各部门人员的总数量
        </div>
        <div class="count">
          <div class="achiev">占比总业绩：</div>
          <div>
            <div>
              总比总业绩 = 业绩（当前已选择的交易类型的业绩） / 业绩（统计日
              期范围内所有交易的业绩） * 100%
            </div>
          </div>
        </div>
        <div class="hover-bottom">
          <IconifyIconOffline icon="warning-filled" class="icon" />
          大区、集群模块，部门的统计数据包括子部门；部门模块的统计数据不包括子部门
        </div>
      </el-popover>
      <div class="tab-list">
        <div
          :class="['tab', state.tabActive === item.id ? 'actived' : '']"
          v-for="item in tabList"
          :key="item.id"
          @click="tabHandel(item.id)"
        >
          {{ item.name }}
        </div>
      </div>
    </div>
    <!-- 大区 -->
    <WarZone v-if="state.tabActive === 1" />
    <!-- 集群 -->
    <Clan v-if="state.tabActive === 2" />
    <!-- 部门 -->
    <Deprtment v-if="state.tabActive === 3" />
    <!-- 个人 -->
    <Personal v-if="state.tabActive === 4" />
  </div>
</template>

<style lang="scss" scoped>
.top {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  .title {
    font-size: 16px;
    font-weight: bold;
    margin-right: 5px;
  }

  .icon {
    color: rgb(154, 154, 154);
    cursor: pointer;
  }
  .tab-list {
    display: flex;
    margin-left: 20px;
    .tab {
      margin-right: 30px;
      cursor: pointer;
    }
    .actived {
      font-size: 16px;
      color: rgb(15, 64, 245);
      border-bottom: 1px solid rgb(15, 64, 245);
    }
  }
}
.hover-title {
  font-size: 16px;
  font-weight: bold;
  margin-right: 5px;
  margin-bottom: 5px;
}
.hover-title-2 {
  font-weight: bold;
  margin-bottom: 5px;
}
.annotate {
  color: rgb(154, 154, 154);
  margin-bottom: 15px;
  font-size: 12px;
}
.hover-bottom {
  display: flex;
  color: rgb(108, 108, 108);
  font-size: 12px;
  .icon {
    margin-right: 5px;
  }
}
.count {
  display: flex;
  .achiev {
    width: 70px;
  }
}
</style>
