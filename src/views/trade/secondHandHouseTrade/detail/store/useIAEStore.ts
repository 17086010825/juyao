/*
 * @Author: bowen
 * @Date: 2023-03-16 08:35:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:03:33
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/secondHand/detail/incomeAndExpenditure/businessProject'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()

const infoStore = useInfoStore()
export const useIAEStore = defineStore('secondHandTradeDetailIAE', () => {
  // 左侧列表
  const businessProjectList = ref<any>({})
  const businessId = ref('')
  // 业务项目单的按钮权限列表
  const businessItemPerm = ref([])

  const getBusinessProjectList = () => {
    api
      .BusinessProjectSheetsList({ dealId: infoStore.primaryId })
      .then((res) => {
        if (res.code === 200) {
          businessProjectList.value = res.data
          if (res.data.length) {
            businessId.value = res.data[0].id
            businessItemPerm.value = res.data[0].butPcPerm
            getDetailList()
          }
        }
      })
    // initEnum()
  }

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
        businessId: businessId.value,
      })
      // 表格
      const { data: staticData } = await api.getStaticList({
        businessId: businessId.value,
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
        businessId: businessId.value,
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
        businessId: businessId.value,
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
    businessId,
    businessProjectList,
    businessItemPerm,
    getBusinessProjectList,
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
