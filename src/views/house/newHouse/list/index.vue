<!--
 * @Author: bowen
 * @Date: 2022-11-03 15:43:41
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-18 10:05:43
 * @Description: file content
-->
<script setup lang="ts">
import TableListVue from './components/TableList/index.vue'
import MapVue from './components/Map/index.vue'
import { useMapStore } from './store/useMapStore'

const activeName = ref('list')

const mapStore = useMapStore()
const menu = [
  {
    label: '地图找房',
    name: 'map',
    component: MapVue,
  },
  {
    label: '楼盘列表',
    name: 'list',
    component: TableListVue,
  },
]

const handleFeatured = (code) => {
  mapStore.params.feature = code
}
const handleSetHouse = (code) => {
  mapStore.params.flagExist = code
}

mapStore.findFeature()
</script>

<template>
  <div style="position: relative">
    <div v-if="activeName === 'map'" style="position: absolute; top: 0px; right: 0">
      <el-button-group>
        <el-button v-for="item in mapStore.featureList" :key="item.code" @click="handleFeatured(item.code)">{{
          item.name
        }}</el-button>
        <el-button @click="handleSetHouse(1)">期房</el-button>
        <el-button @click="handleSetHouse(2)">现房</el-button>
      </el-button-group>
    </div>
    <el-tabs v-model="activeName" type="card">
      <el-tab-pane v-for="item in menu" :key="item.name" :label="item.label" :name="item.name">
        <component :is="item.component" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-tabs__header) {
  margin-bottom: 0;
}
:deep(.el-tabs--card > .el-tabs__header .el-tabs__nav) {
  border: 0;
}

:deep(.el-tabs--card > .el-tabs__header .el-tabs__item.is-active) {
  background-color: #fff;
}

:deep(.el-tabs__item) {
  border: 1px solid var(--el-border-color-light) !important;
  border-top-left-radius: 5px;
  border-top-right-radius: 5px;
  margin-left: 12px;
}
</style>
