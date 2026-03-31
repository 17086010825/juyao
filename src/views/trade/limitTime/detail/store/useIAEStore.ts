/*
 * @Author: bowen
 * @Date: 2023-03-16 08:35:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:16:12
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/limit/detail/incomeAndExpenditure/businessProject'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()

const infoStore = useInfoStore()
export const useIAEStore = defineStore('limitTradeDetailIAE', () => {
  // 收退款
  /** 统计表格数据 */
  const staticList = ref([])
  /** 统计表格加载状态 */
  const staticListLoading = ref(false)
  /** 中介类业绩/金融类业绩 */
  const performanceAmount = ref({
    preIntermediary: 0,
    preFinance: 0,
  })
  /** 成本统计表格数据 */
  const costStaticList = ref([])
  /** 成本统计表格加载状态 */
  const costStaticListLoading = ref(false)
  /** 单据表格数据 */
  const receiptsList = ref([])
  /** 单据表格加载状态 */
  const receiptsListLoading = ref(false)
  /** 单据类型 */
  const receiptsTypes = ref([])
  /** 选中的单据类型code */
  const receiptsType = ref('')

  /**
   * @description: 统计表格
   * @return {*}
   */
  const getStaticList = async () => {
    staticListLoading.value = true
    try {
      // 中介类业绩/金融类业绩
      const { data: performanceData } = await api.getPerformanceList({
        businessId: infoStore.primaryInfo.businessId,
      })
      // 表格
      const { data: staticData } = await api.getStaticList({
        businessId: infoStore.primaryInfo.businessId,
      })
      performanceAmount.value = performanceData
      staticList.value = staticData
    } catch (error) {
    } finally {
      setTimeout(() => {
        staticListLoading.value = false
      }, 300)
    }
  }

  /**
   * @description: 成本表格
   * @return {*}
   */
  const getCostStaticList = async () => {
    costStaticListLoading.value = true
    try {
      const { data: CostStaticData } = await api.getCostStaticList({
        businessId: infoStore.primaryInfo.businessId,
      })
      costStaticList.value = CostStaticData
    } catch (error) {
    } finally {
      setTimeout(() => {
        costStaticListLoading.value = false
      }, 300)
    }
  }

  /**
   * @description: 单据表格
   * @return {*}
   */
  const getReceiptsList = async () => {
    receiptsListLoading.value = true
    try {
      const { data: ReceiptsData } = await api.getReceiptsList({
        businessId: infoStore.primaryInfo.businessId,
        dealId: infoStore.primaryId,
        voucherType: receiptsType.value,
      })
      receiptsList.value = ReceiptsData
    } catch (error) {
    } finally {
      setTimeout(() => {
        receiptsListLoading.value = false
      }, 300)
    }
  }

  /**
   * @description: 请求详情全部接口
   * @return {*}
   */
  const getDetailList = async () => {
    // 表格数据
    getStaticList()
    // 成本
    getCostStaticList()
    // 单据
    getReceiptsList()
    // 单据类型
    const { data: ReceiptsTypeData } = await api.getReceiptsType()

    receiptsTypes.value = ReceiptsTypeData
  }
  return {
    enumMap,
    staticList,
    staticListLoading,
    performanceAmount,
    costStaticList,
    costStaticListLoading,
    receiptsList,
    receiptsListLoading,
    receiptsTypes,
    receiptsType,
    getDetailList,
    getReceiptsList,
  }
})
