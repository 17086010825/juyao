/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-28 09:43:13
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-30 09:56:08
 */

import { http } from '@/utils/http'

// 非房产交易-分页
export const dealOthersPage = (data) => http.post(`deal/others/page`, { data })
// 非房产交易-保存
export const dealOthersSave = (data) => http.post(`deal/others`, { data })
// 非房产交易-详情/回显
export const dealOthersDetail = (data) => http.get(`deal/others/${data.id}`)
// 非房产交易-修改
export const dealOthersUpdate = (data) =>
  http.put(`deal/others/${data.id}`, { data })
