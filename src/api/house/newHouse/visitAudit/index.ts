/*
 * @Description: 一手楼盘-到访审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 13:39:18
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 14:03:00
 */
import { http } from '@/utils/http'

// 一手楼盘-到访审核-列表
export const getNewHouseVisitAudit = (data: object) => {
  return http.post(`/guestHouseTaskVisitCheck/page`, { data })
}

// 一手楼盘-到访审核-审核详情
export const getNewHouseVisitVerifyInfo = (id: string) => {
  return http.get(`/guestHouseTaskVisitCheck/${id}`)
}
