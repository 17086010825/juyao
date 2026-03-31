/*
 * @Author: bowen
 * @Date: 2023-03-16 19:43:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-29 09:10:28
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
  return http.get(`/vouchers/limit/cost/costPayStatistics/${data.businessId}`)
}

/**
 * @description: 成本付款单新增
 * @param {*} data
 * @return {*}
 */
export const saveCostPaymentList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/limit/cost/saveCostPay/${data.dealId}/${data.businessId}`,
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
    `/vouchers/limit/cost/updateCostPay/${data.dealId}/${data.id}/${data.version}`,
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
  return http.get(`/vouchers/limit/cost/byIdCostPay/${data.id}`)
}
