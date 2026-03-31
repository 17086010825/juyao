/*
 * @Author: bowen
 * @Date: 2023-03-15 08:16:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 19:28:27
 * @Description: file content
 */
import { http } from '@/utils/http'
/**
 * @description: 跟进-列表
 * @param {*} data
 * @return {*}
 */
export const getFollowList = async (data): Promise<IResponse> => {
  return http.post(`/deal/follows/news/page`, { data })
}

/**
 * @description: 跟进-新增
 * @param {*} data
 * @return {*}
 */
export const saveFollow = async (data): Promise<IResponse> => {
  return http.post(`/deal/follows/news/`, { data })
}

/**
 * @description: 是否展示新增跟进按钮
 * @param {*} data
 * @return {*}
 */
export const izShowBtn = async (data): Promise<IResponse> => {
  return http.get(`/deal/follows/news/button/${data.dealId}`)
}
