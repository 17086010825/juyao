/*
 * @Author: bowen
 * @Date: 2023-03-15 09:04:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 10:56:13
 * @Description: 跟进相关api
 */

import { http } from '@/utils/http'

/**
 * @description:跟进列表
 * @param {*} data
 * @return {*}
 */
export const getFollowList = (data): Promise<any> => {
  return http.post(`/deal/follows/limitFlash/page`, { data })
}

/**
 * @description:保存跟进
 * @param {*} data
 * @return {*}
 */
export const saveFollow = (data): Promise<any> => {
  return http.post(`/deal/follows/limitFlash`, { data })
}

/**
 * @description: 是否展示新增跟进按钮
 * @param {*} data
 * @return {*}
 */
export const izShowBtn = async (data): Promise<IResponse> => {
  return http.get(`/deal/follows/limitFlash/button/${data.dealId}`)
}
