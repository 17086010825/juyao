/*
 * @Description: 驳回原因api
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 16:00:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 16:08:44
 */
import { http } from '@/utils/http'
import * as mockApi from '@/utils/mock'

// 客源-无效客源审核-驳回
export const invalidCustomerReject = (data: object) => {
  return http.put(`/flow/guestInvalids/reject`, { data })
}

// 新房-报备受理-拒绝受理
export const rejectNewHouseAccept = (data) => {
  return http.put(`/guestHouseTaskAccept/rejection`, { data })
}

// 新房-报备审核-拒绝审核
export const rejectNewHouseCheck = (data) => {
  return http.put(`/guestHouseTaskCheck/checkReject`, { data })
}

// 新房-到访审核-拒绝审核
export const rejectVisitVerify = (data) => {
  return http.put(`/guestHouseTaskVisitCheck/checkReject`, { data })
}

// 新房-认购审核-拒绝审核
export const rejectSubscriptionVerify = (data) => {
  return http.put(`/guestHouseTaskSubscriptionCheck/checkReject`, { data })
}

/**
 * @description: 新房-佣金规则审核列表-驳回
 * @param {*} data
 * @return {*}
 */
export const commissionRuleReject = async (data): Promise<IResponse> => {
  return http.put(
    `/houseNewsCommissionRuleCompanys/flow/checkReject/${data.id}/${data.version}?rejectReason=${data.rejectReason}`,
  )
}
// 成销审核-驳回
export const saleConfirmCheckReject = (data) =>
  http.put('saleConfirmCheck/checkReject', { data })

// 垫佣审核-驳回
export const advanceCheckCheckReject = (data) =>
  http.put('advanceCheck/checkReject', { data })

// 交接单审核-驳回
export const handoverSlipCheckReject = (data) =>
  http.put('handoverSlip/check/checkReject', { data }) // 交接`````单`````审核-驳回

// 成本项目单-驳回
export const vouchersCheckCostsReject = (data) =>
  http.put(`vouchers/check/costs/checkReject/${data.dealId}`, { data })

// 成本付款单-驳回
export const vouchersCheckCostsPayReject = (data) =>
  http.put(`vouchers/check/costPays/checkReject/${data.dealId}`, {
    data,
  })

// 定金返还单-驳回
export const depositReturnSlipReject = (data) =>
  http.put(`vouchers/check/depositReturns/checkReject/${data.dealId}`, {
    data,
  })

// 退款单-驳回
export const depositReturnsReject = (data) =>
  http.put(`vouchers/check/depositReturns/checkReject/${data.dealId}`, {
    data,
  })

// 奖励驳回
export const incentiveReject = (data) => {
  return http.put(`/brokerWageAwards/reject`, { data })
}

// 罚款驳回
export const penaltyReject = (data) => {
  return http.put(`/brokerWageFines/reject`, { data })
}

// 工资申请审核-审核驳回
export const auditSalaryReject = (data) => {
  return http.put(`/wageItems/reject`, { data })
}

// 工资收回-驳回
export const retrieveReject = (data) => {
  // return http.put(`AAAAAA/${data.dealId}`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 工资收回审核-驳回
export const wageAuditRetrieveReject = (data: object) => {
  return http.put(`/takeBacks/reject`, { data })
}

// 设备审核-驳回
export const bindingReject = (data) => {
  return http.put(`/devices/checkReject`, { data })
}
