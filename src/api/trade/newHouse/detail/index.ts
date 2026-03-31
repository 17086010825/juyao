/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-03 13:58:08
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-10 11:27:35
 */
import { http } from '@/utils/http'

/**
 * @description: 基本信息-交易信息
 * @param {*} data
 * @return {*}
 */
export const baseInfoTradeInfo = async (data): Promise<IResponse> => {
  return http.get(`/deal/news/${data.id}`)
}

/**
 * @description: 基本信息-查看电话
 * @param {*} data
 * @return {*}
 */
export const baseInfoPreviewPhoneNumber = async (data): Promise<IResponse> => {
  return http.get(`/deal/news/phone/${data.id}`)
}

/**
 * @description: 基本信息-查看身份证
 * @param {*} data
 * @return {*}
 */
export const baseInfoPreviewIdCardNumber = async (data): Promise<IResponse> => {
  return http.get(`/deal/news/idCard/${data.id}`)
}

/**
 * @description: 基本信息-成销
 * @param {*} data
 * @return {*}
 */
export const confirmationIntoSales = async (data): Promise<IResponse> => {
  return http.post(`/deal/news/saleConfirm/${data.id}`, { data })
}

/**
 * @description: 基本信息-关闭交易
 * @param {*} data
 * @return {*}
 */
export const closeNewHouseTrade = async (data): Promise<IResponse> => {
  return http.put(`/deal/news/close/${data.id}/${data.version}`)
}

/**
 * @description: 基本信息-申请垫佣
 * @param {*} data
 * @return {*}
 */
export const advanceCheck = async (data): Promise<IResponse> => {
  return http.post(`/deal/news/advance/${data.dealId}?documentIds=${data.ids}`)
}

/**
 * @description: 基本信息-查看垫佣详情
 * @param {*} data
 * @return {*}
 */
export const previewAdvanceCheck = async (data): Promise<IResponse> => {
  return http.get(`/advanceCheck/${data.dealId}`)
}
