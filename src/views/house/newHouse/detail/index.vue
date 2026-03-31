<!--
 * @Author: bowen
 * @Date: 2022-11-04 10:09:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 08:49:41
 * @Description: 楼盘详情
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import HeaderVue from './components/Header/Header.vue' // 头部楼盘基本信息
import BaseInfoVue from './components/BaseInfo/BaseInfo.vue' // 基本信息
import LayoutAndImageVue from './components/LayoutAndImage/LayoutAndImage.vue' // 户型图及图片
import SandBoxVue from './components/SandBox/SandBox.vue' // 楼盘沙盘
import DynamicVue from './components/Dynamic/Dynamic.vue' // 楼盘动态
import ReportRulesVue from './components/ReportRules/ReportRules.vue' // 报备带看规则
import CommissionRulesVue from './components/CommissionRules/CommissionRules.vue' // 佣金规则
import ElectronicContractsVue from './components/ElectronicContracts/ElectronicContracts.vue' // 电子合同
import CompetitivePlateVue from './components/CompetitivePlate/CompetitivePlate.vue' // 楼盘竞品盘
import { useInfoStore } from './store/useInfoStore'
import { authFn } from '@/directives'

const route = useRoute()

const activeTab = shallowRef('info')

const tabs = toRaw([
  {
    label: '楼盘信息',
    name: 'info',
    component: BaseInfoVue,
  },
  {
    label: '户型及图片',
    name: 'layout',
    component: LayoutAndImageVue,
  },
  {
    label: '楼盘沙盘',
    name: 'sandBox',
    component: SandBoxVue,
  },
  {
    label: '楼盘动态',
    name: 'dynamic',
    component: DynamicVue,
  },
  {
    label: '报备带看规则',
    name: 'reportRules',
    component: ReportRulesVue,
  },
  {
    label: '佣金规则',
    name: 'commissionRules',
    component: CommissionRulesVue,
  },
  {
    label: '电子合同',
    name: 'electronicContracts',
    component: ElectronicContractsVue,
  },
  {
    label: '楼盘竞品盘',
    name: 'competitivePlate',
    component: CompetitivePlateVue,
  },
])

// scroll高度
const height = ref(0)

const infoStore = useInfoStore()

const hideEditBtn = ref(false)

const authTab = () => {
  const electronicIndex = tabs.findIndex(
    (i) => i.name === 'electronicContracts',
  )
  tabs.forEach((i) => {
    if (
      i.name === 'electronicContracts' &&
      !authFn('houseNewsElectronDeal:list')
    ) {
      tabs.splice(electronicIndex, 1)
    }
  })
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 150 + 41 + 15 + 12 + 14
  height.value = clientHeight - navBarHeight
  infoStore.houseId = route.query.id as string
  infoStore.getHouseInfo()
  hideEditBtn.value = route.query.mode === 'preview'
  authTab()
})
</script>

<template>
  <div>
    <HeaderVue />
    <el-tabs v-model="activeTab" type="border-card" class="demo-tabs">
      <el-tab-pane
        v-for="item in tabs"
        :key="item.name"
        :label="item.label"
        :name="item.name"
      >
        <template v-if="item.name === activeTab">
          <el-scrollbar :height="`${height}px`">
            <component
              :is="item.component"
              :id="route.query.id"
              :hide-edit-btn="hideEditBtn"
            />
          </el-scrollbar>
        </template>
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-tabs) {
  background: var(--el-bg-color);
  margin-top: 12px;
}
:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  color: #fff;
  background: var(--el-color-primary);
}
</style>
