/*
 * @Author: bowen
 * @Date: 2022-11-09 13:14:50
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:06:04
 * @Description: 佣金规则
 */
import { http } from '@/utils/http'

/**
 * @description: 条件查询公司规则列表数据
 * @param {*} data overdue是否过期
 * @return {*}
 */
export const companyRuleList = async (data: { houseId: string; overdue: string | number }): Promise<IResponse> => {
  return http.post(`/houseNewsCommissionRuleCompanys/list`, { data })
}

/**
 * @description: 条件查询门店规则列表数据
 * @param {*} data overdue是否过期
 * @return {*}
 */
export const shopRuleList = async (data: { houseId: string; overdue: string | number }): Promise<IResponse> => {
  return http.post(`/houseNewsCommissionRuleCompanys/store/list`, { data })
}

/**
 * @description: 新增公司规则
 * @param {*} data
 * @return {*}
 */
export const saveRule = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCommissionRuleCompanys`, { data })
}

/**
 * @description: 更新
 * @param {*} data
 * @return {*}
 */
export const updateRule = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCommissionRuleCompanys/${data.id}/${data.version}`, { data })
}

/**
 * @description: 删除
 * @param {*} data
 * @return {*}
 */
export const deleteRule = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsCommissionRuleCompanys/${data.id}/${data.version}`)
}

/**
 * @description: 修改截至日期
 * @param {*} data
 * @return {*}
 */
export const updateDate = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCommissionRuleCompanys/end/date`, { data })
}

/**
 * @description: 设置垫佣规则
 * @param {*} data
 * @return {*}
 */
export const setAdvanceRule = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCommissionRuleCompanys/advance`, { data })
}

/**
 * @description: 查询房源的垫佣规则
 * @param {*} data
 * @return {*}
 */
export const searchAdvanceRule = async (data: { houseId: string }): Promise<IResponse> => {
  return http.get(`/houseNewsCommissionRuleCompanys/advance/${data.houseId}`)
}
