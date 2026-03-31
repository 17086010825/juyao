<!--
 * @Author: bowen
 * @Date: 2023-02-02 10:35:58
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 15:57:51
 * @Description: 详情入口
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import BaseInfoVue from './components/BaseInfo/BaseInfo.vue' // 基本信息
import DepositVue from './components/Deposit/Deposit.vue' // 定金保管
import ContractVue from './components/Contract/Contract.vue' // 合同管理
import IncomeAndExpenditureVue from './components/IncomeAndExpenditure/IncomeAndExpenditure.vue' // 收支统计
import RevenueShareVue from './components/RevenueShare/RevenueShare.vue' // 分成管理
import ProgressVue from './components/Progress/Progress.vue' // 办件进度
import ScannedCopiesOfDocumentsVue from './components/ScannedCopiesOfDocuments/ScannedCopiesOfDocuments.vue' // 文件扫描件
import FollowVue from './components/Follow/Follow.vue' // 跟进
import LogVue from './components/Log/Log.vue' // 日志
import { useInfoStore } from './store/useInfoStore'

const infoStore = useInfoStore()
const route = useRoute()

const tabs = toRaw([
  {
    label: '基本信息',
    name: 'info',
    component: BaseInfoVue,
  },
  {
    label: '定金保管',
    name: 'deposit',
    component: DepositVue,
  },
  {
    label: '合同管理',
    name: 'contract',
    component: ContractVue,
  },
  {
    label: '收支统计',
    name: 'incomeAndExpenditure',
    component: IncomeAndExpenditureVue,
  },
  {
    label: '分成管理',
    name: 'revenueShare',
    component: RevenueShareVue,
  },
  {
    label: '办件进度',
    name: 'progress',
    component: ProgressVue,
  },
  {
    label: '文件扫描件',
    name: 'scannedCopiesOfDocuments',
    component: ScannedCopiesOfDocumentsVue,
  },
  {
    label: '跟进',
    name: 'follow',
    component: FollowVue,
  },
  {
    label: '日志',
    name: 'log',
    component: LogVue,
  },
])
// scroll高度
const height = ref(0)

// const hideEditBtn = ref(false)

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 24 + 40
  height.value = clientHeight - navBarHeight

  infoStore.primaryListId = route.query.id as string
  // hideEditBtn.value = route.query.mode === 'preview'

  infoStore.getInfo()
})
</script>

<template>
  <div>
    <el-tabs v-model="infoStore.activeTab" type="border-card" class="demo-tabs">
      <el-tab-pane
        v-for="item in tabs"
        :key="item.name"
        :label="item.label"
        :name="item.name"
      >
        <template v-if="item.name === infoStore.activeTab">
          <el-scrollbar :height="`${height}px`" style="position: relative">
            <component :is="item.component" />
          </el-scrollbar>
        </template>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-tabs--border-card > .el-tabs__header .el-tabs__item.is-active) {
  position: relative;
  &::after {
    content: '';
    position: absolute;
    left: 0;
    height: 2px;
    width: 100%;
    background-color: #3370ff;
  }
}
:deep(.el-tabs--border-card > .el-tabs__content) {
  padding: 0;
}
</style>
