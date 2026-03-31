/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 17:00:26
 * @Description: 收支统计-退款单
 */
import { http } from '@/utils/http'

/**
 * @description: 退款单新增时统计列表
 * @param {*} data
 * @return {*}
 */
export const staticList = async (data: {
  businessId: string
}): Promise<IResponse> => {
  return http.get(
    `/vouchers/finance/refunds/refundStatistics/${data.businessId}`,
  )
}

/**
 * @description: 退款单新增
 * @param {*} data
 * @return {*}
 */
export const saveBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/finance/refunds/saveRefund/${data.dealId}/${data.businessId}`,
    { data },
  )
}

/**
 * @description: 退款单修改
 * @param {*} data
 * @return {*}
 */
export const updateBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/finance/refunds/updateRefund/${data.dealId}/${data.id}/${data.version}`,
    {
      data,
    },
  )
}

/**
 * @description: 退款单 修改前反显
 * @param {*} data
 * @return {*}
 */
export const beforeEditPreviewBusinessReceiptList = async (
  data,
): Promise<IResponse> => {
  return http.get(`/vouchers/finance/refunds/byIdRefund/${data.id}`)
}
