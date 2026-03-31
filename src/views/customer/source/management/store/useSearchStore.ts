/*
 * @Description:客源管理公共搜索 TODO:del
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-01 08:40:34
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-06 15:14:49
 */
import { defineStore } from 'pinia'
import { useTabAllStore } from '@/views/customer/source/management/store/useTabAllStore'
import { useTabSecondStore } from '@/views/customer/source/management/store/useTabSecondStore'
import { useTabNewStore } from '@/views/customer/source/management/store/useTabNewStore'
import { useTabRentStore } from '@/views/customer/source/management/store/useTabRentStore'
import { useTabFinancialStore } from '@/views/customer/source/management/store/useTabFinancialStore'
import { useTabTradedStore } from '@/views/customer/source/management/store/useTabTradedStore'
import { useTabFitmentStore } from '@/views/customer/source/management/store/useTabFitmentStore'
import { useTabInvalidStore } from '@/views/customer/source/management/store/useTabInvalidStore'
import { useTabTaoStore } from '@/views/customer/source/management/store/useTabTaoStore'
import type * as CustomerType from '@/views/customer/source/management/types'

export const useSearchStore = defineStore('customerSearchStore', () => {
  // 全部、买二手、买新房、租房
  const defaultTabCommonParams = () => {
    return {
      current: 1,
      size: 10,
      // 客户意愿
      KHYY: [],
      // 标签
      BQ: [],
      // 维护情况
      WHQK: [],
      // 客源信息
      KYXX: null,
      // 委托时间
      WTSJ: [] as string[],
      // 心里价位
      XLJWCode: null,
      XLJWMix: null,
      XLJW: null,
      // 建筑面积
      JZMJCode: null,
      JZMJMix: null,
      JZMJ: null,
      // 意向居室
      YXJS: [],
      // 最近带看
      ZJDK: [] as string[],
      // 维护人
      WHR: [],
      // 维护人ids
      WHRS: [],
    }
  }

  // 金融
  const defaultFinancialParams = () => {
    return {
      current: 1,
      size: 10,
      // 客户意愿
      KHYY: [],
      // 标签
      BQ: [],
      // 维护情况
      WHQK: [],
      // 客源信息
      KYXX: null,
      // 维护人
      WHR: [],
      // 维护人
      WHRS: [],
      // 贷款类型
      DKLX: [],
      // 委托时间
      WTSJ: [] as string[],
    }
  }

  // 装修
  const defaultTabFitmentParams = () => {
    return {
      current: 1,
      size: 10,
      // 客户意愿
      KHYY: [],
      // 标签
      BQ: [],
      // 维护情况
      WHQK: [],
      // 客源信息
      KYXX: null,
      // 维护人
      WHR: [],
      WHRS: [],
      // 心里价位
      XLJWCode: null,
      XLJWMix: null,
      XLJW: null,
      // 建筑面积
      JZMJCode: null,
      JZMJMix: null,
      JZMJ: null,
      // 委托时间
      WTSJ: [] as string[],
      //
    }
  }

  // 已成交
  const defaultTabTradedParams = () => {
    return {
      current: 1,
      size: 10,
      // 客源信息
      KYXX: null,
      // 标签
      BQ: [],
      // 成交时间
      CJSJ: [],
      // 客户意愿
      KHYY: [],
      // 维护情况
      WHQK: [],
      // 维护人
      WHR: [],
      WHRS: [],
      // 心里价位
      XLJWCode: null,
      XLJWMix: null,
      XLJW: null,
      // 建筑面积
      JZMJCode: null,
      JZMJMix: null,
      JZMJ: null,
      // 意向居室
      YXJS: [],
      // 委托时间
      WTSJ: [],
    }
  }

  // 无效池
  const defaultTabInvalidParams = () => {
    return {
      current: 1,
      size: 10,
      // 需求类型
      XQLX: [],
      // 维护人
      WHR: [],
      WHRS: [],
      // 无效原因
      WXYY: null,
      // 无效池级别
      WXCJB: null,
      // 进池时间
      JCSJ: [],
      // // 客户信息
      KYXX: null,
    }
  }

  // 淘宝池
  const defaultTabTaoParams = () => {
    return {
      current: 1,
      size: 10,
      // 需求类型
      XQLX: [],
      // 原维护人
      WHR: [],
      WHRS: [],
      // 掉落原因
      DLYY: null,
      // 淘宝chin级别
      TBCJB: null,
      // 进池时间
      JCSJ: [],
      // 客源信息
      KYXX: null,
    }
  }

  const searchState = reactive({
    tabAllSearch: defaultTabCommonParams() as CustomerType.TabCommonSearch,
    tabSecondSearch: defaultTabCommonParams() as CustomerType.TabCommonSearch,
    tabNewSearch: defaultTabCommonParams() as CustomerType.TabCommonSearch,
    tabRentSearch: defaultTabCommonParams() as CustomerType.TabCommonSearch,
    tabFinancialSearch: defaultFinancialParams() as CustomerType.TabFinancialSearch,
    tabTradedSearch: defaultTabTradedParams() as CustomerType.TabTradedSearch,
    tabFitmentSearch: defaultTabFitmentParams() as CustomerType.TabFitmentSearch,
    tabInvalidSearch: defaultTabInvalidParams() as CustomerType.TabInvalidSearch,
    tabTaoSearch: defaultTabTaoParams() as CustomerType.TabTaoSearch,
  })

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number, type: CustomerType.SearchType) {
    switch (type) {
      // 全部Tab
      case 'tabAll': {
        const { getList } = useTabAllStore()
        searchState.tabAllSearch.current = current
        getList()
        break
      }
      // 买二手Tab
      case 'tabSecond': {
        const { getList } = useTabSecondStore()
        searchState.tabSecondSearch.current = current
        getList()
        break
      }
      // 买新房Tab
      case 'tabNew': {
        const { getList } = useTabNewStore()
        searchState.tabNewSearch.current = current
        getList()
        break
      }
      // 租赁Tab
      case 'tabRent': {
        const { getList } = useTabRentStore()
        searchState.tabRentSearch.current = current
        getList()
        break
      }
      // 金融Tab
      case 'tabFinancial': {
        const { getList } = useTabFinancialStore()
        searchState.tabFinancialSearch.current = current
        getList()
        break
      }
      // 装修Tab
      case 'tabFitment': {
        const { getList } = useTabFitmentStore()
        searchState.tabFitmentSearch.current = current
        getList()
        break
      }
      // 已成交Tab
      case 'tabTraded': {
        const { getList } = useTabTradedStore()
        searchState.tabTradedSearch.current = current
        getList()
        break
      }
      // 无效池Tab
      case 'tabInvalid': {
        const { getList } = useTabInvalidStore()
        searchState.tabInvalidSearch.current = current
        getList()
        break
      }
      // 淘宝池Tab
      case 'tabTao': {
        const { getList } = useTabTaoStore()
        searchState.tabTaoSearch.current = current
        getList()
        break
      }
    }
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number, type: CustomerType.SearchType) {
    switch (type) {
      // 全部Tab
      case 'tabAll': {
        const { getList } = useTabAllStore()
        searchState.tabAllSearch.size = size
        getList()
        break
      }
      // 买二手Tab
      case 'tabSecond': {
        const { getList } = useTabSecondStore()
        searchState.tabSecondSearch.size = size
        getList()
        break
      }
      // 买新房Tab
      case 'tabNew': {
        const { getList } = useTabNewStore()
        searchState.tabNewSearch.size = size
        getList()
        break
      }
      // 租赁Tab
      case 'tabRent': {
        const { getList } = useTabRentStore()
        searchState.tabRentSearch.size = size
        getList()
        break
      }
      // 金融Tab
      case 'tabFinancial': {
        const { getList } = useTabFinancialStore()
        searchState.tabFinancialSearch.size = size
        getList()
        break
      }
      //装修Tab
      case 'tabFitment': {
        const { getList } = useTabFitmentStore()
        searchState.tabFitmentSearch.size = size
        getList()
        break
      }
      // 已成交Tab
      case 'tabTraded': {
        const { getList } = useTabTradedStore()
        searchState.tabTradedSearch.size = size
        getList()
        break
      }
      // 无效池Tab
      case 'tabInvalid': {
        const { getList } = useTabInvalidStore()
        searchState.tabInvalidSearch.size = size
        getList()
        break
      }
      // 淘宝池Tab
      case 'tabTao': {
        const { getList } = useTabTaoStore()
        searchState.tabTaoSearch.size = size
        getList()
        break
      }
    }
  }

  /**
   * 搜索
   * @param {CustomerType.SearchType} type
   */
  function handleSearch(type: CustomerType.SearchType) {
    switch (type) {
      // 全部Tab
      case 'tabAll': {
        const { getList } = useTabAllStore()
        searchState.tabAllSearch.current = 1
        getList()
        break
      }
      // 买二手Tab
      case 'tabSecond': {
        const { getList } = useTabSecondStore()
        searchState.tabSecondSearch.current = 1
        getList()
        break
      }
      // 买新房Tab
      case 'tabNew': {
        const { getList } = useTabNewStore()
        searchState.tabNewSearch.current = 1
        getList()
        break
      }
      // 租赁Tab
      case 'tabRent': {
        const { getList } = useTabRentStore()
        searchState.tabRentSearch.current = 1
        getList()
        break
      }
      // 金融Tab
      case 'tabFinancial': {
        const { getList } = useTabFinancialStore()
        searchState.tabFinancialSearch.current = 1
        getList()
        break
      }
      // 装修Tab
      case 'tabFitment': {
        const { getList } = useTabFitmentStore()
        searchState.tabFitmentSearch.current = 1
        getList()
        break
      }
      // 已成交Tab
      case 'tabTraded': {
        const { getList } = useTabTradedStore()
        searchState.tabTradedSearch.current = 1
        getList()
        break
      }
      // 无效池Tab
      case 'tabInvalid': {
        const { getList } = useTabInvalidStore()
        searchState.tabInvalidSearch.current = 1
        getList()
        break
      }
      // 淘宝池Tab
      case 'tabTao': {
        const { getList } = useTabTaoStore()
        searchState.tabTaoSearch.current = 1
        getList()
        break
      }
    }
  }

  /**
   * 重置查询条件
   * @param {CustomerType.SearchType} type
   */
  function handleReset(type: CustomerType.SearchType) {
    switch (type) {
      // 全部Tab
      case 'tabAll':
        searchState.tabAllSearch = defaultTabCommonParams()
        break
      // 买二手Tab
      case 'tabSecond':
        searchState.tabSecondSearch = defaultTabCommonParams()
        break
      // 买新房Tab
      case 'tabNew':
        searchState.tabNewSearch = defaultTabCommonParams()
        break
      // 租赁Tab
      case 'tabRent':
        searchState.tabRentSearch = defaultTabCommonParams()
        break
      // 金融Tab
      case 'tabFinancial':
        searchState.tabFinancialSearch = defaultFinancialParams()
        break
      // 装修Tab
      case 'tabFitment':
        searchState.tabFitmentSearch = defaultTabFitmentParams()
        break
      // 已成交Tab
      case 'tabTraded':
        searchState.tabTradedSearch = defaultTabTradedParams()
        break
      // 无效池Tab
      case 'tabInvalid':
        searchState.tabInvalidSearch = defaultTabInvalidParams()
        break
      // 淘宝池Tab
      case 'tabTao':
        searchState.tabTaoSearch = defaultTabInvalidParams()
        break
    }
  }

  return {
    searchState,
    handleSearch,
    handleReset,
    handleCurrentChange,
    handleSizeChange,
  }
})
