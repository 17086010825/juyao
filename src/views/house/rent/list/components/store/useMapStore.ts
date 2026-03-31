/*
 * @Author: bowen
 * @Date: 2023-02-18 08:34:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-02 08:43:25
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { findFeatureCode } from '@/api/house/newHouse/list'
import * as api from '@/api/house/second/list'

export const useMapStore = defineStore('secondMapFindHouse', () => {
  const featureList = ref([])

  const regionList = ref([])
  const areaList = ref([])
  const villageList = ref([])

  const houseList = ref([])

  const regionCode = ref('')

  const mapHouseList = ref({
    allCount: 0,
    firstInfos: [],
    regions: [],
  })

  const listParams = reactive({
    size: 20,
    current: 1,
    sort: '', // 排序字段
    regionCodes: [], // 区域选择-大区code集合
    areaCodes: [], // 区域选择-商圈code集合
    villageCodes: [], // 区域选择-小区code集合
    secondIds: [], // 房源id范围内查询
    villageName: '', // 小区名称
    tungName: '', // 座栋名称-栋名
    unitName: '', // 座栋名称-单元名
    houseName: '', // 座栋名称-户室名
    codeDeal: '',
    purpose: null,
    peopleType: null,
    peopleUserId: null,
    priceSellSectionVO: {
      min: null,
      max: null,
    },
    priceSellType: null,
    buildAreaSectionVO: {
      min: null,
      max: null,
    },
    buildAreaType: null,
    priceAverageSectionVO: {
      min: null,
      max: null,
    },
    priceAverageType: null,
    numBedroomTypes: [],
    numRestRoomTypes: [],
    floor: null,
    floorType: null,
    directionTypes: [],
    enteringTimeList: [],
    fitUpTypes: [],
    buildYear: null,
    buildYearType: null,
    ownershipYears: null,
    housingTaxation: null,
    favoriteId: null,
    situationTypes: [],
    houseTypes: [],
    houseTagTypes: [],
    remark: '',
    houseStateTypes: [], // 房源状态 HouseStateEnum 枚举
    checkStateTypes: [], // 审核状态 HouseAuditExamineEnum 枚举
    flagMy: true, // 本人维护数据
    flagShop: false, // 本店维护数据
  })
  const params = reactive({
    regionCodes: [],
    areaCodes: [],
    villageCodes: [],
    code: '',
    priceSellSectionVO: {
      min: null,
      max: null,
    },
    priceSellType: null,
    numBedroomTypes: [],
    buildAreaSectionVO: {
      min: null,
      max: null,
    },
    buildAreaType: null,
    priceAverageSectionVO: {
      min: null,
      max: null,
    },
    priceAverageType: null,
    directionTypes: [],
    fitUpTypes: [],
    floor: null,
    floorType: null,
    villageName: '',
    tungName: '',
    unitName: '',
    houseName: '',
    purpose: null,
    houseTypes: [],
    buildYear: null,
    buildYearType: null,
    upperLongitude: 0,
    lowerLongitude: 0,
    leftLatitude: 0,
    rightLatitude: 0,
  })
  const findFeature = () => {
    // findFeatureCode().then((res) => {
    //   featureList.value = res.data
    // })
  }
  const getRegion = () => {
    api.secondHouseMapFindHouseGetRegion(params).then((res) => {
      regionList.value = res.data || []
    })
  }
  const getArea = () => {
    api.secondHouseMapFindHouseGetArea({ ...params, code: regionCode.value }).then((res) => {
      areaList.value = res.data || []
    })
  }
  const getVillage = () => {
    api.secondHouseMapFindHouseGetVillage(params).then((res) => {
      villageList.value = res.data || []
    })
  }
  const getList = () => {
    api.secondHouseMapFindHouseList(listParams).then((res) => {
      houseList.value = res.data || []
    })
  }
  return {
    params,
    featureList,
    regionList,
    areaList,
    villageList,
    houseList,
    regionCode,
    mapHouseList,
    findFeature,
    getList,
    getRegion,
    getArea,
    getVillage,
  }
})
