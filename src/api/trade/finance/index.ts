/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-27 16:51:16
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-29 19:12:44
 */

import { http } from '@/utils/http'

// 金融交易-列表
export const financeTradePage = (data) => {
  return http.post('/deal/finances/page', { data })
}
// 金融交易-保存
export const financeTradeSave = (data) => {
  return http.post('/deal/finances', { data })
}
// 金融交易-编辑回显
export const financeTradeDetail = (data) => {
  return http.get('/deal/finances/' + data.id)
}
// 金融交易-编辑
export const financeTradeUpdate = (data) => {
  return http.put(`/deal/finances/${data.id}`, { data })
}
