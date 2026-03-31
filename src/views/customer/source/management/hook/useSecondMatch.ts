/*
 * @Description: 客源-匹配二手房源 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-16 16:27:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-29 17:58:03
 * @FilePath: \juyao-platform\src\views\customer\source\management\hook\useSecondMatch.ts
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useSecondMatch = () => {
  // 基础信息
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 12,
      sort: null,
      // 区域
      area: [],
      regionCodes: [],
      areaCodes: [],
      villageCodes: [],
      // 居室
      numBedroomTypes: [],
      // 面积
      buildAreaType: null,
      buildAreaSectionVO: null,
      BUILD_SELL_TYPE: null,
      // 售价区间-总价
      priceSellType: null,
      priceSellSectionVO: null,
      PRICE_SELL_TYPE: null,
      // 楼层选择
      floorType: null,
      floor: null,
      FLOOR_TYPE: null,
      // 小区名称
      villageName: null,
      // 房源编号
      codeDeal: null,
      // 角色房源-类型
      peopleType: 1,
      // 角色房源-人员
      peopleUserId: null,
      // 角色房源-人员(格式化用)
      peopleUserIds: [],
      // 用途
      purpose: null,
      // 朝向
      directionTypes: [],
      // 装修
      fitUpTypes: [],
      // 建筑年代
      buildYearType: null,
      // 把山临街
      situationTypes: [],
      // 特色
      houseTagTypes: [],
    }
  }

  const matchState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.SecondMatchSearch,
    // 特色标签
    featureData: {} as CustomerType.FeatureDataType,
    // 客源信息
    guestInfo: {} as any,
    // 需求信息
    demandInfo: {} as any,
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await requestFeatureList()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    matchState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    matchState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    matchState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    matchState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    matchState.search = defaultSearchParams()
  }

  function handleSort(sortField) {
    switch (sortField) {
      // 房源分
      case 'housingScore': {
        // 第一次点击：升序
        if (
          !matchState.search.sort ||
          matchState.search.sort?.indexOf('housingScore') === -1
        ) {
          matchState.search.sort = '+housingScore'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+housingScore') {
          matchState.search.sort = '-housingScore'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-housingScore') {
          matchState.search.sort = null
        }
        break
      }
      // 单价
      case 'priceAverage': {
        // 第一次点击：升序
        if (
          !matchState.search.sort ||
          matchState.search.sort?.indexOf('priceAverage') === -1
        ) {
          matchState.search.sort = '+priceAverage'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+priceAverage') {
          matchState.search.sort = '-priceAverage'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-priceAverage') {
          matchState.search.sort = null
        }
        break
      }
      // 总价
      case 'priceSell': {
        // 第一次点击：升序
        if (
          !matchState.search.sort ||
          matchState.search.sort?.indexOf('priceSell') === -1
        ) {
          matchState.search.sort = '+priceSell'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+priceSell') {
          matchState.search.sort = '-priceSell'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-priceSell') {
          matchState.search.sort = null
        }
        break
      }
      // 面积
      case 'buildArea': {
        // 第一次点击：升序
        if (
          !matchState.search.sort ||
          matchState.search.sort?.indexOf('buildArea') === -1
        ) {
          matchState.search.sort = '+buildArea'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+buildArea') {
          matchState.search.sort = '-buildArea'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-buildArea') {
          matchState.search.sort = null
        }
        break
      }
    }
    getList()
  }

  const handleIntervalChange = (row, type) => {
    switch (type) {
      // 售价区间
      case 'PRICE_SELL_TYPE':
        matchState.search.priceSellType = row.code
        matchState.search.priceSellSectionVO = { min: row.min, max: row.max }
        matchState.search.PRICE_SELL_TYPE = row.code
          ? row.codeName
          : row.mixName
        break
      // 楼层选择
      case 'FLOOR_TYPE':
        matchState.search.priceSellType = row.code
        matchState.search.priceSellSectionVO = { min: row.min, max: row.max }
        matchState.search.FLOOR_TYPE = row.code ? row.codeName : row.mixName
        break
      // 面积区间
      case 'BUILD_SELL_TYPE':
        matchState.search.buildAreaType = row.code
        matchState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        matchState.search.BUILD_SELL_TYPE = row.code
          ? row.codeName
          : row.mixName
        break
    }
  }

  /**
   * 获取二手房源特色标签
   */
  const requestFeatureList = async () => {
    const res: any = await api.getSecondHouseFeatures()
    matchState.featureData = res.data || {}
  }

  /**
   * 获取客源信息
   * @param {string} guestId
   * @param {(0 | 1)} type 0:电话号为****; 1:真实电话号
   */
  const requestCustomerInfo = async (guestId: string, type: 0 | 1) => {
    const res: any = await api.getCustomerInfo(guestId, type)
    matchState.guestInfo = res.data || {}
  }

  /**
   * 获取客源需求详情
   * @param {string} guestId
   */
  const requestDemandInfo = async (demandId: string) => {
    const res: any = await api.getSecondHouseDemandInfo(demandId)
    matchState.demandInfo = res.data || {}
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', matchState.search)
    const res: any = await api.getSecondHouseList(matchState.search)
    matchState.tableData = res?.data || []
    matchState.total = res?.total || 0
  }

  return {
    matchState,
    initEnums,
    enumMap,
    handleCurrentChange,
    handleSizeChange,
    setMaxHeight,
    getList,
    handleSearch,
    handleReset,
    handleIntervalChange,
    requestCustomerInfo,
    requestDemandInfo,
    handleSort,
  }
}

export default useSecondMatch
