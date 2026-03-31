/*
 * @Author: bowen
 * @Date: 2023-03-22 14:31:32
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 15:00:48
 * @Description: 二手详情打印
 */
import { http } from '@/utils/http'

/**
 * @description: 定金保管返还单打印
 * @param {*}
 * @return {*}
 */
export const depositReturn = (data): Promise<any> => {
  return http.get(`/vouchers/prints/depositReturn/${data.id}`)
}
/**
 * @description: 购房费用预算打印
 * @param {*}
 * @return {*}
 */
export const budgetPrint = (data): Promise<any> => {
  return http.get(`/vouchers/prints/budgetPrint/${data.id}`)
}
/**
 * @description: 定金保管单打印
 * @param {*}
 * @return {*}
 */
export const deposit = (data): Promise<any> => {
  return http.get(`/vouchers/prints/deposit/${data.id}`)
}
/**
 * @description: 业务收款单打印
 * @param {*}
 * @return {*}
 */
export const collectionPrint = (data): Promise<any> => {
  return http.get(`/vouchers/prints/collectionPrint/${data.id}`)
}

/**
 * @description: 成本付款单打印
 * @param {*}
 * @return {*}
 */
export const costPayPrint = (data): Promise<any> => {
  return http.get(`/vouchers/prints/costPayPrint/${data.id}`)
}

/**
 * @description: 退款单打印
 * @param {*}
 * @return {*}
 */
export const refundPrint = (data): Promise<any> => {
  return http.get(`/vouchers/prints/refundPrint/${data.id}`)
}

/**
 * @description: 欠款打印
 * @param {*}
 * @return {*}
 */
export const arrearsPrint = (data): Promise<any> => {
  return http.get(`/vouchers/prints/arrearsPrint/${data.id}`)
}
