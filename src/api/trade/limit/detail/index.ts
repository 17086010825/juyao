/*
 * @Author: bowen
 * @Date: 2023-03-15 08:20:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 10:54:29
 * @Description: 二手交易详情
 */
import { http } from '@/utils/http'

export const baseInfo = (data): Promise<any> => {
  return http.get(`/dealLimitFlashInfo/queryParticulars?id=${data.id}`)
}

/**
 * @description: 变动其他经纪人可见房源
 * @param {*} data
 * @return {*}
 */
export const otherBrokerVisible = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInfo/editFlagSee?id=${data.id}&flagOtherSee=${data.flagOtherSee}`,
  )
}

/**
 * @description: 查看手机号
 * @param {*} data
 * @return {*}
 */
export const previewPhoneNumber = (data): Promise<any> => {
  return http.get(`/dealLimitFlashInfo/queryRealNumber?id=${data.id}`)
}

/**
 * @description: 新增买入/卖出交易
 * @param {*} data
 * @return {*}
 */
export const createBuyOrSaleTrade = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInfo/addBuyOrSaleDeal`, { data })
}

/**
 * @description: 买卖成交信息
 * @param {*} data
 * @return {*}
 */
export const BuyOrSaleTradeInfo = (data): Promise<any> => {
  return http.get(`/dealLimitFlashInfo/queryDealList?id=${data.id}`)
}

/**
 * @description: 结案
 * @param {*} data
 * @return {*}
 */
export const caseClosed = (data): Promise<any> => {
  return http.get(`/dealLimitFlashInfo/settleDeal?id=${data.id}`)
}

/**
 * @description: 关闭交易
 * @param {*} data
 * @return {*}
 */
export const closeTrade = (data): Promise<any> => {
  return http.get(`/dealLimitFlashInfo/closeDeal?id=${data.id}`)
}
