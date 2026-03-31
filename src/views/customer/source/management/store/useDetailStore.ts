/*
 * @Description: 客源详情store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-10 15:58:01
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-12 09:10:58
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { defineStore } from 'pinia'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
export const useDetailStore = defineStore('customerDetailStore', () => {
  const detailState = reactive({
    activeTab: '',
    // 客源tab详情
    customerDetailList: [],
    activeDetail: {} as any,
    // 当前需求id
    demandId: null,
    // 客源信息
    guestInfo: {} as any,
    //日志信息
    logList: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  function handleTabClick(tab: TabsPaneContext) {
    console.log('====tab======', tab)
    detailState.activeTab = `${tab.paneName}`
    const current = detailState.customerDetailList[tab.index] || {}
    detailState.activeDetail = current
    detailState.demandId = current.id
  }

  /**
   * 获取客源需求详情
   * @param {string} guestId
   */
  const getCustomerDetail = async (guestId: string) => {
    const res: any = await api.getCustomerDetail(guestId)
    const list = res.data || []
    detailState.customerDetailList = list

    const find = list.find((v) => v.title === detailState.activeTab)
    if (!find) {
      detailState.activeTab = `${list[0]?.title}`
      detailState.activeDetail = list[0] || {}
      detailState.demandId = (list[0] || {}).id
    } else {
      detailState.activeTab = find.title
      detailState.activeDetail = find
      detailState.demandId = find.id
    }
  }

  /**
   * 获取客源信息
   * @param {string} guestId
   * @param {(0 | 1)} type 0:电话号为****; 1:真实电话号
   */
  const getCustomerInfo = async (guestId: string, type: 0 | 1) => {
    const res: any = await api.getCustomerInfo(guestId, type)
    detailState.guestInfo = res.data || {}
  }

  /**
   * 获取日志列表
   * @param {string} demandId
   */
  const getCustomerLog = async (demandId: string) => {
    const res: any = await api.getCustomerDemandLogList({ current: 1, size: 5, businessId: demandId })
    detailState.logList = res.data || []
  }

  return {
    enumMap,
    detailState,
    initEnums,
    handleTabClick,
    getCustomerDetail,
    getCustomerInfo,
    getCustomerLog,
  }
})
