/*
 * @Author: bowen
 * @Date: 2023-03-15 13:39:20
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 13:43:29
 * @Description: 贷款信息 TODO:未对
 */
import { http } from '@/utils/http'

/**
 * @description: 贷款列表
 * @param {*}
 * @return {*}
 */
export const loanList = (data): Promise<any> => {
  return http.get(`/dealSecondLoanInfos/list/${data.id}`)
}

/**
 * @description: 贷款详情
 * @param {*} data 贷款id
 * @return {*}
 */
export const loanDetail = (data): Promise<any> => {
  return http.get(`/dealSecondLoanInfos/${data.id}`)
}

/**
 * @description:保存贷款
 * @param {*} data
 * @return {*}
 */
export const saveLoan = (data): Promise<any> => {
  return http.post(`/dealSecondLoanInfos/${data.id}`, { data })
}

/**
 * @description:保存贷款
 * @param {*} data
 * @return {*}
 */
export const updateLoan = (data): Promise<any> => {
  return http.put(`/dealSecondLoanInfos/${data.id}`, { data })
}

/**
 * @description: 删除贷款
 * @param {*} data
 * @return {*}
 */
export const deleteLoan = (data): Promise<any> => {
  return http.delete(`/dealSecondLoanInfos/${data.id}/${data.version}`)
}
