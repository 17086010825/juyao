/*
 * @Description: 一手楼盘-认购审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-09 08:55:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:07:23
 */
import { http } from '@/utils/http'

// 一手楼盘-认购审核-列表
export const getNewHouseSubscription = (data: object) => {
  return http.post(`/guestHouseTaskSubscriptionCheck/page`, { data })
}

// 一手楼盘-到访审核-列表
export const getNewHouseVisitAudit = (data: object) => {
  return http.post(`/guestHouseTaskVisitCheck/page`, { data })
}

// 一手楼盘-到访审核-审核详情
export const getNewHouseVisitVerifyInfo = (id: string) => {
  return http.get(`/guestHouseTaskVisitCheck/${id}`)
}
