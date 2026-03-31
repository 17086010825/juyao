/*
 * @Author: bowen
 * @Date: 2023-03-16 19:43:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 17:55:05
 * @Description: 成本付款单
 */
import { http } from '@/utils/http'

/**
 * @description: 成本付款单统计列表
 * @param {*} data
 * @return {*}
 */
export const staticList = async (data: {
  businessId: string
}): Promise<IResponse> => {
  return http.get(`/vouchers/second/cost/costPayStatistics/${data.businessId}`)
}

/**
 * @description: 成本付款单新增
 * @param {*} data
 * @return {*}
 */
export const saveCostPaymentList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/second/cost/saveCostPay/${data.dealId}/${data.businessId}`,
    { data },
  )
}

/**
 * @description: 成本付款单修改
 * @param {*} data
 * @return {*}
 */
export const updateCostPaymentList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/second/cost/updateCostPay/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 成本付款单 修改前反显
 * @param {*} data
 * @return {*}
 */
export const beforeEditPreviewCostPaymentList = async (
  data,
): Promise<IResponse> => {
  return http.get(`/vouchers/second/cost/byIdCostPay/${data.id}`)
}

// /**
//  * @description: 成本付款单 查看详情(快照)
//  * @param {*} data
//  * @return {*}
//  */
// export const previewCostItemList = async (data): Promise<IResponse> => {
//   return http.get(`/vouchers/snapshots/snapshotRefundDetail/${data.id}`)
// }
