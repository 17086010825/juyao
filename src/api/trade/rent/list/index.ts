/*
 * @Author: bowen
 * @Date: 2023-03-14 15:59:36
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-30 11:25:45
 * @Description: 二手列表api
 */
import { http } from '@/utils/http'

// 租赁交易-分页
export function rentPage(data) {
  return http.post('dealLeases/page', { data })
}

// 租赁交易-创建交易保存
export function rentTradeSave(data) {
  return http.post('dealLeases', { data })
}
// 租赁交易-详情回显
export function rentTradeSee(data) {
  return http.get(`dealLeases/${data.id}`)
}
// 租赁交易-编辑交易
export function rentTradeUpdate(data) {
  return http.put(`dealLeases/${data.id}/${data.version}`, { data })
}
