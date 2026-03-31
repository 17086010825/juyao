/*
 * @Author: bowen
 * @Date: 2022-12-11 09:27:34
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-31 10:33:44
 * @Description: file content
 */

import { defineStore } from 'pinia'
import { findFeatureCode } from '@/api/house/newHouse/list'
import * as api from '@/api/house/newHouse/list'

export const useMapStore = defineStore('mapFindHouse', () => {
  const featureList = ref([])

  const regionList = ref([])

  const houseList = ref([])

  const mapHouseList = ref({
    allCount: 0,
    firstInfos: [],
    regions: [],
  })

  const params = ref({
    size: 10,
    current: 1,
    villageName: '',
    flagExist: '',
    feature: '',
    roomCodes: null,
    totalPriceType: null,
    totalPriceSectionVO: { min: null, max: null },

    saleStatus: null,
    renovation: null,
    purposeList: null,
    openDateType: null,
    areaSectionVO: { min: null, max: null },
    regionCodes: null,
    areaCodes: null,
    coordinateVO: {
      upperLongitude: 0,
      lowerLongitude: 0,
      leftLatitude: 0,
      rightLatitude: 0,
    },
  })
  const findFeature = () => {
    findFeatureCode().then((res) => {
      featureList.value = res.data
    })
  }
  const getRegion = () => {
    api.findRegionList(params.value).then((res) => {
      mapHouseList.value = res.data || []
    })
  }
  const getHouse = () => {
    api.findHouseList(params.value).then((res) => {
      mapHouseList.value = res.data || []
    })
  }
  const getList = () => {
    api.newHousePage(params.value).then((res) => {
      houseList.value = res.data || []
    })
  }
  return {
    params,
    featureList,
    regionList,
    houseList,
    mapHouseList,
    findFeature,
    getList,
    getRegion,
    getHouse,
  }
})
