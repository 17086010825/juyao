/*
 * @Description: 新房客户申请审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-30 15:23:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:07:05
 */
import { http } from '@/utils/http'

// 报备受理-列表
export const getNewHouseReportAccept = async (data): Promise<IResponse> => {
  return http.post(`/guestHouseTaskAccept/page`, { data })
}

// 报备受理-去受理详情
export const getNewHouseAcceptanceInfo = async (id: string) => {
  return http.get(`/guestHouseTaskAccept/${id}`)
}

// 报备受理-去受理
export const acceptNewHouseReport = async (data: object) => {
  return http.put(`/guestHouseTaskAccept/accept`, { data })
}

// 报备受理渠道列表
export const reportAcceptChannelList = async (id: string) => {
  return http.get(`/guestHouseTaskAccept/partners/${id}`)
}

// 报备审核-列表
export const getNewHouseReportVerify = async (data) => {
  return http.post(`/guestHouseTaskCheck/page`, { data })
}

// 报备审核-审核详情
export const getNewHouseVerifyInfo = async (id: string) => {
  return http.get(`/guestHouseTaskCheck/${id}`)
}

// 报备审核-填写注意事项
export const saveReportAttention = async (data: object) => {
  return http.put(`/guestHouseTaskCheck/checkAdopt`, { data })
}

// 一手楼盘-到访审核-审核通过
export const confirmVisitVerify = (data: object) => {
  return http.put(`/guestHouseTaskVisitCheck/checkAdopt`, { data })
}

// 一手楼盘-到访审核-审核详情
export const getNewHouseVisitVerifyInfo = (id: string) => {
  return http.get(`/guestHouseTaskVisitCheck/${id}`)
}

// 一手楼盘-认购审核-审核通过
export const confirmSubscriptionVerify = (data: object) => {
  return http.put(`/guestHouseTaskSubscriptionCheck/checkAdopt`, { data })
}

// 一手楼盘-认购审核-审核详情
export const getNewHouseSubscriptionVerifyInfo = (id: string) => {
  return http.get(`/guestHouseTaskSubscriptionCheck/${id}`)
}
