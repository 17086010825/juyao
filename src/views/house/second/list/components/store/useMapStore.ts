/*
 * @Author: bowen
 * @Date: 2023-02-18 08:34:26
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 08:30:10
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { findFeatureCode } from '@/api/house/newHouse/list'
import * as api from '@/api/house/second/map'

export const useMapStore = defineStore('secondMapFindHouse', () => {
  const featureList = ref([])

  const regionList = ref([])
  const areaList = ref([])
  const villageList = ref([])

  const houseList = ref([])
  const allCount = ref(0)

  const regionCode = ref('')

  const mapHouseList = ref({
    allCount: 0,
    firstInfos: [],
    regions: [],
  })
  // 可视区域
  const bounds = reactive({
    leftLatitude: 0, // 西南角纬度
    lowerLongitude: 0, // 西南角经度
    upperLongitude: 0, // 东北角经度
    rightLatitude: 0, // 东北角纬度
  })
  // 是否是搜索状态
  const isSearchStatus = ref(false)
  // 共用搜索参数(包含地图区域搜索)
  const defaultPublicParams = () => ({
    // regionCodes: [], // 区域选择-大区code集合
    // areaCodes: [], // 区域选择-商圈code集合
    // villageCodes: [], // 区域选择-小区code集合
    villageName: '', // 小区名称
    // tungName: '', // 座栋名称-栋名
    // unitName: '', // 座栋名称-单元名
    // houseName: '', // 座栋名称-户室名
    // priceSellType: null,
    // priceSellSectionVO: {
    //   min: null,
    //   max: null,
    // },
    // buildAreaType: null,
    // buildAreaSectionVO: {
    //   min: null,
    //   max: null,
    // },
    // 单价
    PRICE_AVERAGE_TYPE: '请选择',
    priceAverageType: null,
    priceAverageSectionVO: {
      min: null,
      max: null,
    },
    // numBedroomTypes: [],
    // 楼层选择
    PRICE_FLOOR_TYPE: '请选择',
    floorType: null,
    // floor: {
    //   min: null,
    //   max: null,
    // },
    // 朝向
    directionTypes: [],
    // 装修状况
    fitUpTypes: [],
    // 房屋用途
    purpose: null,
    // 房屋类型
    houseTypes: [],
    // buildYear: null,
    // 建筑年代
    buildYearType: null,
  })
  const publicParams = reactive(defaultPublicParams())
  // 房源列表搜索参数
  const defaultListParams = () => ({
    size: 20,
    current: 1,
    // sort: '', // 排序字段
    // secondIds: [], // 房源id范围内查询
    // codeDeal: '',
    // peopleType: null,
    // peopleUserId: null,
    // numRestRoomTypes: [],
    // enteringTimeList: [],
    // ownershipYears: null,
    // housingTaxation: null,
    // favoriteId: null,
    // situationTypes: [],
    // houseTagTypes: [],
    // remark: '',
    // houseStateTypes: [], // 房源状态 HouseStateEnum 枚举
    // checkStateTypes: [], // 审核状态 HouseAuditExamineEnum 枚举
    // flagMy: false, // 本人维护数据
    // flagShop: false, // 本店维护数据
  })
  const listParams = reactive(defaultListParams())

  const getRegion = () => {
    return api.secondHouseMapFindHouseGetRegion({ ...publicParams, ...bounds }).then((res) => {
      regionList.value = res.data || []
    })
  }
  const getArea = () => {
    return api.secondHouseMapFindHouseGetArea({ ...publicParams, ...bounds }).then((res) => {
      areaList.value = res.data || []
    })
  }
  const getVillage = () => {
    return api.secondHouseMapFindHouseGetVillage({ ...publicParams, ...bounds }).then((res) => {
      villageList.value = res.data || []
    })
  }
  const getList = (params?: any) => {
    return api.secondHouseMapFindHouseList({ ...listParams, ...publicParams, ...bounds, ...params }).then((res) => {
      houseList.value = res.data || []
      allCount.value = res.total
    })
  }

  const handleSearchVillage = () => {
    isSearchStatus.value = true
    getList()
    getVillage()
  }

  const handleReset = () => {
    Object.assign(publicParams, defaultPublicParams())
    Object.assign(listParams, defaultListParams())
    getRegion()
    getArea()
    getVillage()
    getList()
  }

  return {
    listParams,
    publicParams,
    bounds,
    isSearchStatus,
    featureList,
    regionList,
    areaList,
    villageList,
    houseList,
    allCount,
    regionCode,
    mapHouseList,
    getList,
    getRegion,
    getArea,
    getVillage,
    handleSearchVillage,
    handleReset,
  }
})
