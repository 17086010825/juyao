/*
 * @Author: bowen
 * @Date: 2023-03-15 09:04:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 11:17:11
 * @Description: 跟进相关api
 */

import { http } from '@/utils/http'

/**
 * @description:跟进列表
 * @param {*} data
 * @return {*}
 */
export const getFollowList = (data): Promise<any> => {
  return http.post(`/deal/follows/finance/page`, { data })
}

/**
 * @description:保存跟进
 * @param {*} data
 * @return {*}
 */
export const saveFollow = (data): Promise<any> => {
  return http.post(`/deal/follows/finance`, { data })
}

/**
 * @description: 是否展示新增跟进按钮
 * @param {*} data
 * @return {*}
 */
export const izShowBtn = async (data): Promise<IResponse> => {
  return http.get(`deal/follows/finance/button/${data.dealId}`)
}
