<!--
 * @Description: 内网增客、增房量
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-11 10:53:04
-->
<script setup lang="ts">
import WarZone from '@/views/dataStatistics/tenantSource/IntranetUp/component/WarZone.vue'
import Clan from '@/views/dataStatistics/tenantSource/IntranetUp/component/Clan.vue'
import Deprtment from '@/views/dataStatistics/tenantSource/IntranetUp/component/Deprtment.vue'
import Personal from '@/views/dataStatistics/tenantSource/IntranetUp/component/Personal.vue'

import { useIndexStore } from '@/views/dataStatistics/tenantSource/IntranetUp/store/useIndexStore'
const { tabList, state, tabHandel } = useIndexStore()
</script>

<template>
  <div class="Intranet-up">
    <div class="top">
      <span class="title">内网增客数量/增房数量</span>
      <el-popover placement="top-start" :width="500" trigger="hover">
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
        <div class="hover-title">内网增客量/增房量</div>
        <div class="hover-title-2">增客量：统计日期范围内新增客源的数量</div>
        <div class="annotate">
          *
          注：统计创建客源的数量；掉入淘宝池、无效池、删除不影响增客量；转移客源计入增客量
        </div>
        <div class="hover-title-2">
          增房量：统计日期范围内新增二手房源、租赁房源的数量
        </div>

        <div class="annotate">* 注：以房源的录入人为准</div>
        <div class="hover-bottom">
          <IconifyIconOffline icon="warning-filled" class="icon" />
          战区、家族模块，部门的统计数据包括子部门；部门模块的统计数据不包括子部门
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
</style>
