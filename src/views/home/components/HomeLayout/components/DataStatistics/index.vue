<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:33:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 21:16:29
 * @Description: 数据统计模块
-->
<script setup lang="ts">
import BrokerVue from '@/views/home/components/HomeLayout/components/DataStatistics/components/Broker.vue'
import DeptVue from '@/views/home/components/HomeLayout/components/DataStatistics/components/Dept.vue'
import AreaVue from '@/views/home/components/HomeLayout/components/DataStatistics/components/Area.vue'
import AdminVue from '@/views/home/components/HomeLayout/components/DataStatistics/components/Admin.vue'

import { useHomeStore } from '@/views/home/store/useHomeStore'
const homeStore = useHomeStore()
const module = {
  broker: {
    component: BrokerVue,
  },
  dept: {
    component: DeptVue,
  },
  area: {
    component: AreaVue,
  },
  admin: {
    component: AdminVue,
  },
}
</script>

<template>
  <div class="dataStatistics">
    <component :is="module[homeStore.role].component" />
  </div>
</template>

<style scoped lang="scss">
.dataStatistics {
  width: 100%;
  height: 150px;
  background: linear-gradient(90deg, #ffffff 0%, #ffffff 100%);
  border-radius: 4px;
  padding: 16px 20px;
}
</style>
