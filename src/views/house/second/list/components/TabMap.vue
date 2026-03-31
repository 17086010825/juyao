<!--
 * @Author: bowen
 * @Date: 2023-02-11 14:35:57
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 08:36:27
 * @Description: 二手地图找房
-->

<script setup lang="ts">
import MapFindHouse from '@/components/BaiduMap/MapFindHouse/index.vue'
import { useMapStore } from '@/views/house/second/list/components/store/useMapStore'
import * as api from '@/api/house/second/list'
import useEnum from '@/hook/useEnum'
const mapStore = useMapStore()
const { initEnum, enumMap } = useEnum()


/**
  * 处理
  *
  * @param {*} row
  * @param {*} type
  */
function handleIntervalChange(row, type) {
  switch (type) {
    case 'price':
      mapStore.publicParams.priceAverageType = row.code
      mapStore.publicParams.priceAverageSectionVO = { min: row.min, max: row.max }
      mapStore.publicParams.PRICE_AVERAGE_TYPE = row.code ? row.codeName : row.mixName
      break;
    case 'floor':
      mapStore.publicParams.floorType = row.code
      mapStore.publicParams.floor = { min: row.min, max: row.max }
      mapStore.publicParams.PRICE_FLOOR_TYPE = row.code ? row.codeName : row.mixName
      break;

    default:
      break;
  }

}
const houseTypeEnum = ref([])
/**
 * 根据房屋用途获取房屋类型枚举
 */
const requestHouseTypesByPurpose = async (purpose) => {
  const res: any = await api.getHouseTypesByPurpose({ type: 'houseTypeEnum', purpose })
  houseTypeEnum.value = res.data || []
}
initEnum()
</script>

<template>
  <div class="main">
    <div class="searchBar">
      <QueryBox has-more @search="mapStore.handleSearchVillage" @reset="mapStore.handleReset">
        <template #show>
          <QueryItem label="楼盘名称">
            <el-input v-model="mapStore.publicParams.villageName" placeholder="请输入楼盘名称" />
          </QueryItem>
          <QueryItem label="单价" label-width="70">
            <IntervalSearch :placeholder="mapStore.publicParams.PRICE_AVERAGE_TYPE"
              :enums="enumMap['HouseNewPriceScreenEnum']" unit="万元" @change="handleIntervalChange($event, 'price')" />
          </QueryItem>

        </template>
        <template #hide>
          <QueryItem label="朝向选择">
            <el-select v-model="mapStore.publicParams.directionTypes" multiple placeholder="请选择" filterable
              class="jy-el-select">
              <el-option v-for="item in enumMap['orientation_type']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="装修状况">
            <el-select v-model="mapStore.publicParams.fitUpTypes" multiple placeholder="请选择" filterable
              class="jy-el-select">
              <el-option v-for="item in enumMap['HouseFitUpEnum']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
          <!-- TODO: 这块是区间选择，需要对接字段 -->
          <QueryItem label="楼层选择">
            <IntervalSearch :placeholder="mapStore.publicParams.PRICE_FLOOR_TYPE"
              :enums="enumMap['HouseSecondHouseFloorEnum']" unit="层" @change="handleIntervalChange($event, 'floor')" />
            <!-- <el-select v-model="mapStore.publicParams.floorType" placeholder="请选择" filterable class="jy-el-select">
                                    <el-option v-for="item in enumMap['HouseSecondHouseFloorEnum']" :key="item.code" :label="item.label"
                                      :value="item.code" />
                                  </el-select> -->

          </QueryItem>
          <!-- 房屋用途-房屋类型存在联动关系 -->
          <QueryItem label="房屋用途">
            <el-select v-model="mapStore.publicParams.purpose" placeholder="请选择" filterable class="jy-el-select"
              @change="requestHouseTypesByPurpose">
              <el-option v-for="item in enumMap['HousePurposeEnum']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="房屋类型">
            <el-select v-model="mapStore.publicParams.houseTypes" multiple placeholder="请先选择房屋用途" filterable
              class="jy-el-select">
              <el-option v-for="item in houseTypeEnum" :key="item.code" :label="item.label" :value="item.code" />
            </el-select>
          </QueryItem>
          <QueryItem label="建筑年代">
            <el-select v-model="mapStore.publicParams.buildYearType" placeholder="请选择" filterable class="jy-el-select">
              <el-option v-for="item in enumMap['HouseSecondHouseBuildYearEnum']" :key="item.code" :label="item.label"
                :value="item.code" />
            </el-select>
          </QueryItem>
        </template>
      </QueryBox>
    </div>
    <div class="map">
      <MapFindHouse />
    </div>
  </div>
</template>

<style lang="scss" scoped></style>
