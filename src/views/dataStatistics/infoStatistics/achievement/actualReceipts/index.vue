<!--
 * @Description: 区域型业绩
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 19:23:00
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/component/WarZone.vue'
import Clan from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/component/Personal.vue'
import { useIndexStore } from '@/views/dataStatistics/infoStatistics/achievement/actualReceipts/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">实收款业绩</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">实收款业绩：为部门PK使用</div>
        <div class="count">
          <div class="achiev">实收款业绩：</div>
          <div>
            <div>实收款业绩 = 已收金额 - 退款单 - 成本单</div>
            <div>退款单：审核已通过的退款单，只包含已收款退款</div>
            <div>成本单：审核已通过的成本项目单</div>
          </div>
        </div>
        <div class="annotate">
          *
          注：二手房交易、租赁交易、非房产交易和限时闪卖交易，实收款业绩为统计周期内新增的业务项目单、业务收款单、审核已通过的成本项目单、审核已通过的退款单以上类型的交易实收款业绩小于0时按照业绩为0计算；金融交易的实收款业绩是统计周期内新增的业务收款单、审核审核已通过的成本项目单、审核已通过的退款单；新房交易的实收款业绩是统计周期内创建的交易和业务项目单
        </div>
        <div class="hover-title-2">
          成交单数：按照第1个创建的业务项目单分成部门比例计算单数，无中介类分成时按照0.3单计算
        </div>
        <div class="annotate">
          例如：中介类分成，经纪人A分成比例60%，经纪人B分成比例40%，经纪人A成交0.6单，经纪人B成交0.3单；金融类分成按照上述分成比例时，经纪人A成交单数：0.3
          * 0.6 = 0.18单，经纪人B成交单数：0.3 * 0.4 = 0.12单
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
