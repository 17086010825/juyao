<!--
 * @Description:新房成交转化率
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-14 13:19:13
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/infoStatistics/newHouse/conversionRate/component/WarZone.vue'
import Clan from '@/views/dataStatistics/infoStatistics/newHouse/conversionRate/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/infoStatistics/newHouse/conversionRate/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/infoStatistics/newHouse/conversionRate/component/Personal.vue'
import { useIndexStore } from '@/views/dataStatistics/infoStatistics/newHouse/conversionRate/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">新房成交转化率</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">成交单数</div>
        <div class="hover-title-2">新增客户量：统计日期范围内新增客户量</div>
        <div class="hover-title-2">
          报备量：统计日期范围内新增审核已通过的报备数量
        </div>
        <div class="hover-title-2">
          到访量：统计日期范围内新增审核已通过的到访数量
        </div>
        <div class="hover-title-2">
          成交量：统计日期范围内成交的新房交易的数量
        </div>
        <div class="hover-title-2">到访转化率：到访量 / 报备量 * 100%</div>
        <div class="hover-title-2">成交转化率：成交量 / 到访量 * 100%</div>
        <div class="hover-title-2">客户成交转化率：成交量 / 客户量 * 100%</div>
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
