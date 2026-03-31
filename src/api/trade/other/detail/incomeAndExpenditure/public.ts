/*
 * @Author: bowen
 * @Date: 2023-03-16 18:28:31
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 15:43:21
 * @Description: 公用
 */
import { http } from '@/utils/http'

/**
 * @description: 单据-作废
 * @param {*} data
 * @return {*}
 */
export const voided = async (data: {
  dealId: string
  id: string
  version: number
}): Promise<IResponse> => {
  return http.put(`/vouchers/toVoid/${data.dealId}/${data.id}/${data.version}`)
}

/**
 * @description: 单据-撤回
 * @param {*} data
 * @return {*}
 */
export const retract = async (data: {
  dealId: string
  id: string
  version: number
}): Promise<IResponse> => {
  return http.put(`/vouchers/retract/${data.dealId}/${data.id}/${data.version}`)
}

/**
 * @description: 单据-上传证明材料()
 * @param {*} data 单据id
 * @return {*}
 */
export const uploadFiles = async (data: { id: string }): Promise<IResponse> => {
  return http.put(`/vouchers/uploadFiles/${data.id}`)
}

/**
 * @description: 可控成本
 * @param {*} data
 * @return {*}
 */
export const previewCost = async (data: {
  businessId: string
}): Promise<IResponse> => {
  return http.get(`/vouchers/controlledCost/${data.businessId}`)
}
