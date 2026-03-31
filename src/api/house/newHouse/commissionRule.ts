/*
 * @Author: bowen
 * @Date: 2023-01-11 09:33:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 11:25:39
 * @Description: file content
 */
import { http } from '@/utils/http'

/**
 * @description: 佣金规则审核列表
 * @param {*} data
 * @return {*}
 */
export const commissionRuleList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCommissionRuleCompanys/flow/page`, { data })
}

/**
 * @description: 审批通过
 * @param {*} data
 * @return {*}
 */
export const commissionRulePass = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCommissionRuleCompanys/flow/checkAdopt/${data.id}/${data.version}`)
}
