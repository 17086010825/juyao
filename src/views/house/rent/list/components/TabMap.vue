<!--
 * @Author: bowen
 * @Date: 2023-02-11 14:35:57
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-18 15:19:38
 * @Description: 二手地图找房
-->

<script setup lang="ts">
import MapFindHouse from '@/components/BaiduMap/MapFindHouse/index.vue'
import { useMapStore } from '@/views/house/second/list/components/store/useMapStore'
const mapStore = useMapStore()
</script>

<template>
  <div class="main">
    <div class="searchBar">
      <QueryBox :has-more="false">
        <template #show>
          <QueryItem label="楼盘名称">
            <el-input v-model="mapStore.params.villageName" placeholder="请输入楼盘名称" />
          </QueryItem>
          <!-- <QueryItem label="行政区搜索">
            <el-select>
              <el-option v-for="item in regionList" :key="item.value" :label="item.label" :value="item.value" />
            </el-select>
          </QueryItem> -->
        </template>
      </QueryBox>
    </div>
    <div class="map">
      <MapFindHouse />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
