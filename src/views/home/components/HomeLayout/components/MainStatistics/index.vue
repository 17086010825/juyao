<!--
 * @Author: bowen
 * @Date: 2023-04-18 20:33:13
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 14:21:44
 * @Description: 主统计模块
-->
<script setup lang="ts">
import ModuleHeaderVue from '@/views/home/components/ModuleHeader.vue'
import PieVue from '@/views/home/components/HomeLayout/components/MainStatistics/components/Pie.vue'
import BarVue from '@/views/home/components/HomeLayout/components/MainStatistics/components/Bar.vue'
import ProgressVue from '@/views/home/components/HomeLayout/components/MainStatistics/components/Progress.vue'
import BrokerVue from '@/views/home/components/HomeLayout/components/MainStatistics/components/Broker.vue'
import CurrentMonthDetailVue from '@/views/home/components/HomeLayout/components/MainStatistics/components/CurrentMonthDetail.vue'

import { useHomeStore } from '@/views/home/store/useHomeStore'
import useDialog from '@/hook/useDialog'

const { dialog, openDialog, closeDialog } = useDialog()
const homeStore = useHomeStore()

const module = {
  broker: {
    left_title: '近7日工作',
    left_sub_title: '',
    right_title: '近日商机',
    right_sub_title: '',
    component: BrokerVue,
  },
  dept: {
    left_title: '本周工作',
    left_sub_title: '时间范围：04.10至04.16',
    right_title: '本月业绩',
    right_sub_title: '更新时间：2023.04.01 10:00:00',
    component: BarVue,
  },
  area: {
    left_title: '本月业绩占比',
    left_sub_title: '时间范围：04.10至04.16',
    right_title: '本月业绩',
    right_sub_title: '更新时间：2023.04.01 10:00:00',
    component: ProgressVue,
  },
  admin: {
    left_title: '本月业绩占比',
    left_sub_title: '时间范围：04.10至04.16',
    right_title: '本月业绩',
    right_sub_title: '更新时间：2023.04.01 10:00:00',
    component: BarVue,
  },
}
</script>

<template>
  <div class="mainStatistics">
    <el-row>
      <el-col :span="11">
        <ModuleHeaderVue
          :title="module[homeStore.role].left_title"
          :sub="module[homeStore.role].left_sub_title"
          :has-more="false"
        />
        <PieVue />
      </el-col>
      <el-col :span="13">
        <ModuleHeaderVue
          :title="module[homeStore.role].right_title"
          :sub="module[homeStore.role].right_sub_title"
          @more="openDialog('CurrentMonthDetailVue')"
        />
        <div class="jy-align-center" style="margin-top: 12px">
          <component :is="module[homeStore.role].component" />
        </div>
      </el-col>
    </el-row>
    <CurrentMonthDetailVue
      :visible="dialog['CurrentMonthDetailVue']"
      @close="closeDialog('CurrentMonthDetailVue')"
    />
  </div>
</template>

<style scoped lang="scss">
.mainStatistics {
  width: 100%;
  height: 240px;
  background: #ffffff;
  border-radius: 4px;
  padding: 16px 20px;
  .title {
    font-size: 14px;
    font-family: PingFangSC-Semibold, PingFang SC;
    font-weight: 600;
    color: #646a73;
  }
  .arrow {
    width: 14px;
    height: 14px;
  }
}
</style>
