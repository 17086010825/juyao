<!--
 * @Description: 数据统计-首页
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 17:58:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-17 08:59:52
-->
<script setup lang="ts">
import Administrators from '@/views/dataStatistics/home/component/pageCom/Administrators.vue'
import WarZone from '@/views/dataStatistics/home/component/pageCom/WarZone.vue'
import Department from '@/views/dataStatistics/home/component/pageCom/Department.vue'
</script>

<template>
  <div class="home">
    <!-- 根据权限显示首页 -->

    <div>
      <!-- 管理员 -->
      <!-- <Administrators /> -->
      <!-- 战区负责人 -->
      <!-- <WarZone /> -->
      <!-- 部门负责人 -->
      <Department />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.home {
  background: #fff;
  padding: 20px;
}
</style>
