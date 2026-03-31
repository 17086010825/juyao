/*
 * @Description: 匹配租房
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 10:40:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 13:48:24
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useRentMatch = () => {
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
      // 户室
      numBedroomTypes: [],
      // 面积区间
      buildAreaType: null,
      buildAreaSectionVO: null,
      BUILD_AREA_TYPE: null,
      // 租金区间
      monthRentType: null,
      monthRentSectionVO: null,
      MONTH_RENT_TYPE: null,
      // 付款周期
      payPeriod: [],
      // 角色房源-类型
      peopleType: null,
      // 角色房源-人员
      peopleUserId: null,
      // 角色房源-人员(格式化用)
      peopleUserIds: [],
      // 小区名称
      villageName: null,
      // 房源编号
      codeDeal: null,
      // 房屋用途
      purpose: null,
      // 朝向选择
      directionTypes: [],
      // 楼层选择
      floorType: null,
      floor: null,
      FLOOR_TYPE: null,
      // 房屋配套
      houseMatchingCodes: [],
      // 标签特色
      houseTagTypes: [],
    }
  }

  const matchState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.RentMatchSearch,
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
      // 租金
      case 'monthRent': {
        // 第一次点击：升序
        if (!matchState.search.sort || matchState.search.sort?.indexOf('monthRent') === -1) {
          matchState.search.sort = '+monthRent'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+monthRent') {
          matchState.search.sort = '-monthRent'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-monthRent') {
          matchState.search.sort = null
        }
        break
      }
      // 面积
      case 'buildArea': {
        // 第一次点击：升序
        if (!matchState.search.sort || matchState.search.sort?.indexOf('buildArea') === -1) {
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
      // 面积区间
      case 'BUILD_AREA_TYPE':
        matchState.search.buildAreaType = row.code
        matchState.search.buildAreaSectionVO = { min: row.min, max: row.max }
        matchState.search.BUILD_AREA_TYPE = row.code ? row.codeName : row.mixName
        break
      // 租金区间
      case 'MONTH_RENT_TYPE':
        matchState.search.monthRentType = row.code
        matchState.search.monthRentSectionVO = { min: row.min, max: row.max }
        matchState.search.MONTH_RENT_TYPE = row.code ? row.codeName : row.mixName
        break
      // 楼层区间
      case 'FLOOR_TYPE':
        matchState.search.floorType = row.code
        matchState.search.floor = { min: row.min, max: row.max }
        matchState.search.FLOOR_TYPE = row.code ? row.codeName : row.mixName
        break
    }
  }

  /**
   * 获取二手房源特色标签 TODO:缺租赁的标签接口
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
    const res: any = await api.getRentHouseDemandInfo(demandId)
    matchState.demandInfo = res.data || {}
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', matchState.search)
    const res: any = await api.getRentHouseList(matchState.search)
    matchState.tableData = res?.data || []
    matchState.total = res?.total || 0
  }

  return {
    enumMap,
    initEnums,
    matchState,
    handleCurrentChange,
    handleSizeChange,
    setMaxHeight,
    getList,
    handleSearch,
    handleReset,
    requestCustomerInfo,
    requestFeatureList,
    requestDemandInfo,
    handleIntervalChange,
    handleSort,
  }
}

export default useRentMatch
