/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 16:59:55
 * @Description: 收支统计-业务收款
 */
import { http } from '@/utils/http'

/**
 * @description: 业务收款单新增时统计列表
 * @param {*} data
 * @return {*}
 */
export const staticList = async (data: {
  businessId: string
}): Promise<IResponse> => {
  return http.get(`/vouchers/finance/collections/add/list/${data.businessId}`)
}
/**
 * @description: 业务收款单新增时 定金保管单列表
 * @param {*} data
 * @return {*}
 */
export const depositHoldList = async (data: {
  dealId: string
}): Promise<IResponse> => {
  return http.get(
    `/vouchers/finance/collections/add/collectionDeposit/${data.dealId}`,
  )
}

/**
 * @description: 业务收款单新增
 * @param {*} data
 * @return {*}
 */
export const saveBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/finance/collections/saveCollection/${data.dealId}/${data.businessId}`,
    { data },
  )
}

/**
 * @description: 业务收款单修改
 * @param {*} data
 * @return {*}
 */
export const updateBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/finance/collections/updateCollection/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 业务收款单 修改前反显
 * @param {*} data
 * @return {*}
 */
export const beforeEditPreviewBusinessReceiptList = async (
  data,
): Promise<IResponse> => {
  return http.get(`/vouchers/finance/collections/byIdCostCollection/${data.id}`)
}
