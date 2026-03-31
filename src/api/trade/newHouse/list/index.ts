/*
 * @Author: bowen
 * @Date: 2023-03-14 15:59:36
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-27 14:38:48
 * @Description:
 */
import { http } from '@/utils/http'

// 新房交易-分页
export const newTradePage = (data) => {
  return http.post('/deal/news/page', { data })
}
