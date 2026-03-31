<!--
 * @Description: 已收款业绩
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 17:58:56
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/infoStatistics/achievement/received/component/WarZone.vue'
import Clan from '@/views/dataStatistics/infoStatistics/achievement/received/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/infoStatistics/achievement/received/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/infoStatistics/achievement/received/component/Personal.vue'
import { useIndexStore } from '@/views/dataStatistics/infoStatistics/achievement/received/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">已收款业绩</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">已收款业绩</div>
        <div class="count">
          <div class="achiev">已收业绩：</div>
          <div>
            <div>已收款业绩 = 已收金额 - 退款单 - 成本单</div>
            <div>退款单：审核已通过的退款单，只包含已收款退款</div>
            <div>成本单：审核已通过的成本项目单</div>
          </div>
        </div>
        <div class="annotate">
          *
          注：二手房交易、租赁交易、金融交易、非房产交易和限时闪卖交易，实收款业绩为统计周期内的业务收款单、审核已通过的成本项目单、审核已通过的退款单；新房交易：在统计周期内产生对账成功的业务收款单、审核已通过的成本项目单、审核已通过的退款，并且其所属的业务项目单未收金额为0时，计算其已收款业绩，计算公式同上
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
