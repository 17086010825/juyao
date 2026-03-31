/*
 * @Author: bowen
 * @Date: 2023-03-15 08:20:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 09:57:23
 * @Description: 非房产交易详情
 */
import { http } from '@/utils/http'

export const baseInfo = (data): Promise<any> => {
  return http.get(`/deal/others/${data.id}`)
}

/**
 * @description: 结案
 * @param {*} data
 * @return {*}
 */
export const caseClosed = (data): Promise<any> => {
  return http.put(`/deal/others/conclude/${data.id}/${data.version}`)
}

/**
 * @description: 关闭交易
 * @param {*} data
 * @return {*}
 */
export const closeTrade = (data): Promise<any> => {
  return http.put(`/deal/others/close/${data.id}/${data.version}`)
}
