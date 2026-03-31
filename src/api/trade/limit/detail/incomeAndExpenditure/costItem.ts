/*
 * @Author: bowen
 * @Date: 2023-03-16 19:43:15
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-29 09:10:22
 * @Description: 成本项目单
 */
import { http } from '@/utils/http'

/**
 * @description: 成本项目单明细查询
 * @param {*} data
 * @return {*}
 */
export const detailedSearch = async (data): Promise<IResponse> => {
  return http.get(
    `/dealConfigProjects/listByDealTypeAndExpendType/${data.dealType}/${data.expendType}`,
  )
}

/**
 * @description: 成本项目单新增
 * @param {*} data
 * @return {*}
 */
export const saveCostItemList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/limit/cost/saveCost/${data.dealId}/${data.businessId}`,
    { data },
  )
}

/**
 * @description: 成本项目单修改
 * @param {*} data
 * @return {*}
 */
export const updateCostItemList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/limit/cost/updateCost/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 成本项目单 修改前反显
 * @param {*} data
 * @return {*}
 */
export const beforeEditPreviewCostItemList = async (
  data,
): Promise<IResponse> => {
  return http.get(`/vouchers/limit/cost/byIdCost/${data.id}`)
}
