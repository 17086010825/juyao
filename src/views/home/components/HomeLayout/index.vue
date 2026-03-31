<!--
 * @Author: bowen
 * @Date: 2023-04-18 18:55:41
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 13:11:24
 * @Description: 首页
-->
<script setup lang="ts">
import GoodNewsBannerVue from '@/views/home/components/HomeLayout/components/GoodNewsBanner/index.vue'
import MissionVue from '@/views/home/components/HomeLayout/components/Mission/index.vue'
import DataStatisticsVue from '@/views/home/components/HomeLayout/components/DataStatistics/index.vue'
import NewsVue from '@/views/home/components/HomeLayout/components/News/index.vue'
import MainStatisticsVue from '@/views/home/components/HomeLayout/components/MainStatistics/index.vue'
import NoticeVue from '@/views/home/components/HomeLayout/components/Notice/index.vue'
import HallOfHonourVue from '@/views/home/components/HomeLayout/components/HallOfHonour/index.vue'
</script>

<template>
  <div style="padding-bottom: 12px">
    <el-row :gutter="18" style="margin-bottom: 12px">
      <el-col :span="16">
        <GoodNewsBannerVue />
      </el-col>
      <el-col :span="8">
        <MissionVue />
      </el-col>
    </el-row>
    <el-row :gutter="18" style="margin-bottom: 12px">
      <el-col :span="16">
        <DataStatisticsVue />
      </el-col>
      <el-col :span="8">
        <NewsVue />
      </el-col>
    </el-row>
    <el-row :gutter="18">
      <el-col :span="16">
        <MainStatisticsVue style="margin-bottom: 12px" />
        <NoticeVue />
      </el-col>
      <el-col :span="8">
        <HallOfHonourVue />
      </el-col>
    </el-row>
  </div>
</template>

<style scoped></style>
