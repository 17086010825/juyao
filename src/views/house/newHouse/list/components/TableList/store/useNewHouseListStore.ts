/*
 * @Author: bowen
 * @Date: 2022-11-04 09:32:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-17 09:17:42
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { newHouseList } from '@/api/house/newHouse/list'
export const useNewHouseListStore = defineStore('newHouseList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const houseId = ref('')

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    villageName: '',
    totalPriceName: '',
    totalPriceType: null,
    totalPriceSectionVO: {
      min: null,
      max: null,
    },
    priceName: '',
    priceType: null,
    priceSectionVO: {
      min: null,
      max: null,
    },
    areaName: '',
    areaType: null,
    areaSectionVO: {
      min: null,
      max: null,
    },
    roomCodes: [],
    saleStatus: [],
    renovation: '',
    purposeList: [],
    featureList: [],
    dealEndDateList: [],
    openDateList: [],
    region: [],
    regionCodes: [],
    areaCodes: [],
  })

  const listParams = reactive(defaultListParams())

  const beforeGet = (searchParams) => {
    if (!searchParams) {
      return {}
    }
    if (searchParams.region) {
      searchParams.regionCodes = []
      searchParams.areaCodes = []
      searchParams.region.forEach((item) => {
        if (!(searchParams.regionCodes as any[]).includes(item[0])) {
          searchParams.regionCodes.push(item[0])
        }
        if (item.length === 2) {
          if (!(searchParams.areaCodes as any[]).includes(item[1])) {
            searchParams.areaCodes.push(item[1])
          }
        }
      })
    }
    return searchParams
  }
  const getList = async () => {
    listLoadingStatus.value = true
    const params = await beforeGet(listParams)
    const res: any = await newHouseList(params)
    list.value = res.data
    listTotal.value = res.total
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  return {
    list,
    listTotal,
    listLoadingStatus,
    listParams,
    houseId,
    getList,
    listParamsReset,
  }
})
