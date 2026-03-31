/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-19 16:31:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 08:21:13
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useNewMatch = () => {
  // 基础信息
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 12,
      sort: null,
      // 特色
      featureList: [],
      // 单价
      priceType: null,
      priceSectionVO: null,
      PRICE_TYPE: null,
      // 总价
      totalPriceType: null,
      totalPriceSectionVO: null,
      TOTAL_PRICE_TYPE: null,
      // 区域
      expectAreaCodes: [],
      // 面积
      areaType: null,
      areaSectionVO: null,
      AREA_TYPE: null,
      // 居室
      roomCodes: [],
      // 用途
      purposeList: [],
      // 装修
      renovations: [],
      // 房态
      flagExist: null,
      // 楼盘名称
      villageName: null,
      // 开盘时间
      openDateList: [],
      // 交房日期
      deliveryTimeList: [],
    }
  }

  const matchState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.NewMatchSearch,
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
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
      // 单价
      case 'priceMin': {
        // 第一次点击：升序
        if (!matchState.search.sort || matchState.search.sort?.indexOf('priceMin') === -1) {
          matchState.search.sort = '+priceMin'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+priceMin') {
          matchState.search.sort = '-priceMin'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-priceMin') {
          matchState.search.sort = null
        }
        break
      }
      // 面积
      case 'areaMin': {
        // 第一次点击：升序
        if (!matchState.search.sort || matchState.search.sort?.indexOf('areaMin') === -1) {
          matchState.search.sort = '+areaMin'
          // 升序 -> 降序
        } else if (matchState.search.sort === '+areaMin') {
          matchState.search.sort = '-areaMin'
          // 降序 -> 取消排序
        } else if (matchState.search.sort === '-areaMin') {
          matchState.search.sort = null
        }
        break
      }
    }
    getList()
  }

  /**
   * 关闭 楼盘匹配
   */
  function closeSecondMatchDialog(emits) {
    emits('close')
  }

  const handleIntervalChange = (row, type) => {
    switch (type) {
      // 总价
      case 'TOTAL_PRICE_TYPE':
        matchState.search.totalPriceType = row.code
        matchState.search.totalPriceSectionVO = { min: row.min, max: row.max }
        matchState.search.TOTAL_PRICE_TYPE = row.code ? row.codeName : row.mixName
        break
      // 单价
      case 'PRICE_TYPE':
        matchState.search.priceType = row.code
        matchState.search.priceSectionVO = { min: row.min, max: row.max }
        matchState.search.PRICE_TYPE = row.code ? row.codeName : row.mixName
        break
      // 面积
      case 'AREA_TYPE':
        matchState.search.areaType = row.code
        matchState.search.areaSectionVO = { min: row.min, max: row.max }
        matchState.search.AREA_TYPE = row.code ? row.codeName : row.mixName
        break
    }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', matchState.search)
    const res: any = await api.getNewHouseList(matchState.search)
    matchState.tableData = res?.data ?? []
    matchState.total = res?.total ?? 0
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
    closeSecondMatchDialog,
    handleSort,
  }
}

export default useNewMatch
