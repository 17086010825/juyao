<!--
 * @Description:人事档案
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-24 13:11:01
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/personneStatistics/files/component/WarZone.vue'
import Clan from '@/views/dataStatistics/personneStatistics/files/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/personneStatistics/files/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/personneStatistics/files/component/Personal.vue'
import { useIndexStore } from '@/views/dataStatistics/personneStatistics/files/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">人事档案</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">人事档案</div>
        <div class="hover-title-2">
          当前在职人数：当前时间节点的在职人数，与选择的统计日期无关
        </div>
        <div class="hover-title-2">
          入职量：统计日期范围内新增的入职人数，包括复职
        </div>
        <div class="hover-title-2">离职量：统计日期范围内新增的离职人数</div>
        <div class="hover-title-2">
          1-7天离职人数：统计日期范围内在1-7天内离职的人数
        </div>
        <div class="hover-title-2">
          8-15天离职人数：统计日期范围内在8-15天内离职的人数
        </div>
        <div class="hover-title-2">
          16-30天离职人数：统计日期范围内在16-30天内离职的人数
        </div>
        <div class="hover-title-2">
          31-60天离职人数：统计日期范围内在31-60天内离职的人数
        </div>
        <div class="hover-title-2">
          60天以上离职人数：统计日期范围内在60天以上离职的人数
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
    <!-- <Personal v-if="state.tabActive === 4" /> -->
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
