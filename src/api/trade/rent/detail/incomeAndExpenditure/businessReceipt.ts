/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-16 18:38:36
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
  return http.get(`/vouchers/lease/collections/add/list/${data.businessId}`)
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
    `/vouchers/lease/collections/add/collectionDeposit/${data.dealId}`,
  )
}

/**
 * @description: 业务收款单新增
 * @param {*} data
 * @return {*}
 */
export const saveBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/lease/collections/saveCollection/${data.dealId}/${data.businessId}`,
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
    `/vouchers/lease/collections/updateCollection/${data.dealId}/${data.id}/${data.version}`,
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
  return http.get(`/vouchers/lease/collections/byIdCostCollection/${data.id}`)
}

/**
 * @description: 业务收款单 查看详情(快照)
 * @param {*} data
 * @return {*}
 */
export const previewBusinessReceiptList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/snapshots/snapshotCollectionDetail/${data.id}`)
}
