/*
 * @Author: bowen
 * @Date: 2023-03-14 16:19:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 19:26:58
 * @Description: 公用api
 */
import { http } from '@/utils/http'
// 创建交易-客源
export const guestInfosPage = (data) => http.post(`/guestInfos/page`, { data })
// 创建交易-保存
export const dealSecondsSave = (data) => http.post(`/dealSeconds`, { data })
// 交易列表-办件情况枚举
export const dealConfigHandlerConditionsList = () =>
  http.post(`/dealConfigHandlerConditions/list`)

// 交易单据新增按钮的按钮权限
export const tradeVouchersAddBtnPerm = (data: {
  dealId: string
  dealType: string
}): any => http.get(`/vouchers/perm/pc/${data.dealId}/${data.dealType}`)
