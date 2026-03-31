/*
 * @Author: bowen
 * @Date: 2023-03-15 08:20:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 11:23:14
 * @Description: 金融交易详情
 */
import { http } from '@/utils/http'

export const baseInfo = (data): Promise<any> => {
  return http.get(`/deal/finances/${data.id}`)
}

/**
 * @description: 查看手机号
 * @param {*} data
 * @return {*}
 */
export const previewPhoneNumber = (data): Promise<any> => {
  return http.get(`/deal/finances/phone/${data.id}`)
}

/**
 * @description: 查看身份证
 * @param {*} data
 * @return {*}
 */
export const previewIdCardNumber = (data): Promise<any> => {
  return http.get(`/deal/finances/idCard/${data.id}`)
}

/**
 * @description: 结案
 * @param {*} data
 * @return {*}
 */
export const caseClosed = (data): Promise<any> => {
  return http.put(`/deal/finances/conclude/${data.id}/${data.version}`)
}

/**
 * @description: 关闭交易
 * @param {*} data
 * @return {*}
 */
export const closeTrade = (data): Promise<any> => {
  return http.put(`/deal/finances/close/${data.id}/${data.version}`)
}

/**
 * @description: 上传交接单
 * @param {*} data
 * @return {*}
 */
export const uploadHandoverSlip = (data): Promise<any> => {
  return http.post(`/deal/files/finance/handover`, { data })
}

/**
 * @description:撤回交接单
 * @param {*} data
 * @return {*}
 */
export const withDrawnHandoverSlip = async (data): Promise<IResponse> => {
  return http.get(`/deal/files/finance/handover/recall/${data.id}`)
}
