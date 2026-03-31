/*
 * @Description: 业绩工资
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 16:54:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 08:41:10
 */
import { http } from '../utils/http'

/**
 * 周期业绩工资明细-列表
 * @param {object} data
 * @return {*}
 */
export const getCycleList = (data: object) => {
  // return http.post(`/adminUsers/page`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 业绩工资-列表
 * @param {object} data
 * @return {*}
 */
export const getPerformanceList = (data: object) => {
  return http.post(`/wagePerformanceInfos/page`, { data })
}

/**
 * 发放条件符合发放情况详情
 * @param {string} id
 * @return {*}
 */
export const getGrantCondition = (id: string) => {
  return http.get(`/wagePerformanceInfos/condition/${id}`)
}

/**
 * 业绩工资-互转操作
 * @param {object} data
 * @return {*}
 */
export const convertPerformance = (data: object) => {
  return http.post(`/wagePerformanceInfos/transfer`, { data })
}

/**
 * 业绩工资-允许发放
 * @param {object} data
 * @return {*}
 */
export const grantPerformance = (data: object) => {
  return http.post(`/wagePerformanceInfos/permit`, { data })
}

/**
 * 业绩工资-不予发放
 * @param {object} data
 * @return {*}
 */
export const rejectPerformance = (data: object) => {
  return http.post(`/wagePerformanceInfos/refuse`, { data })
}

/**
 * 工资发放-列表
 * @param {object} data
 * @return {*}
 */
export const getWageGrantList = (data: object) => {
  return http.post(`/wageGrantWages/page`, { data })
}

/**
 * 工资发放-获取当前发放的所有批次号
 * @return {*}
 */
export const getWageGrantBatchNo = () => {
  return http.get(`/wageGrantWages/list/numbers`)
}

/**
 * 工资结算-列表
 * @param {object} data
 * @return {*}
 */
export const getSettlementList = (data: object) => {
  return http.post(`/wageSettleWages/page`, { data })
}

/**
 * 业绩工资-重新计算
 *
 * @param {object} data
 * @return {*}
 */
export const settlementAgain = (data: object) => {
  // return http.post(`/adminUsers/page`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 结算工资
 */
export const saveSettleSalary = () => {
  // return http.post(`/adminUsers/page`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 获取中介类&金融&限时闪卖工资明细
 *
 * @param {string} id
 * @return {*}
 */
export const getIntermediateList = (id: string) => {
  return http.get(`/wageSettleWages/detail/per/${id}`)
}

/**
 * 获取封盘返还单明细
 * @param {string} id
 * @return {*}
 */
export const getReturnList = (id: string) => {
  return http.get(`/wageSettleWages/detail/return/${id}`)
}

/**
 *  工资结算-查看罚款详情
 * @param {string} id
 * @return {*}
 */
export const getSettlePenaltyList = (id: string) => {
  return http.get(`/wageSettleWages/detail/fine/${id}`)
}

/**
 *  工资结算-查看奖励详情
 * @param {string} id
 * @return {*}
 */
export const getSettleIncentiveList = (id: string) => {
  return http.get(`/wageSettleWages/detail/award/${id}`)
}

/**
 * 工资结算-查看借款明细
 * @param {string} id
 * @return {*}
 */
export const getSettleBorrowList = (id: string) => {
  return http.get(`/wageSettleWages/detail/capital/${id}`)
}

/**
 * 工资结算-查看收款明细
 *
 * @param {string} id
 */
export const getSettlePayeeList = (id: string) => {
  return http.get(`/wageSettleWages/detail/back/${id}`)
}

/**
 * 工资结算-查看端口详细
 * @param {string} id
 * @return {*}
 */
export const getSettlePortList = (id: string) => {
  return http.get(`/wageSettleWages/detail/port/${id}`)
}

/**
 * 工资结算-有底薪差值详细
 * @param {string} id
 * @return {*}
 */
export const getSettleDifferenceList = (id: string) => {
  return http.get(`/wageSettleWages/detail/salary/${id}`)
}

/**
 * 变更付款银行
 * @param {object} data
 * @return {*}
 */
export const changePayeeBank = (data: any) => {
  return http.put(`/wageGrantWages/${data.id}/${data.bankId}`)
}

/**
 * 工资发放-开始发放
 * @param {object} data
 * @return {*}
 */
export const saveGrantSalary = () => {
  return http.get(`/wageGrantWages/start/grant`)
}

/**
 * 工资发放-生成凭证
 * @param {object} data
 * @return {*}
 */
export const createGrantToken = () => {
  // return http.post(`/adminUsers/page`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 工资发放-退回发放
 * @param {object} data
 * @return {*}
 */
export const withdrawGrant = () => {
  return http.get(`/wageGrantWages/back/grant`)
}

/**
 * 工资处理申请-列表
 * @param data
 */
export const getWageApplyList = (data: object) => {
  return http.post(`/wageItems/page`, { data })
}

/**
 * 工资处理申请-撤回
 * @return {*}
 */
export const applyWithdraw = (id: string) => {
  return http.put(`/wageItems/revoke/${id}`)
}

/**
 * 回执单上传
 * @return {*}
 */
export const uploadSalaryReceipt = () => {
  // return http.post(`/adminUsers/page`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 工资申请审核-列表
 * @return {*}
 */
export const getWageApplyAuditList = (data: object) => {
  return http.post(`/wageItems/checkPage`, { data })
}

/**
 * 工资申请审核-审核通过
 * @return {*}
 */
export const auditSalary = (id: string) => {
  return http.put(`/wageItems/check/${id}`)
}

/**
 * 工资收回-列表
 * @param {object} data
 */
export const retrieveSalaryList = (data: object) => {
  return http.post(`/takeBacks/page`, { data })
}

/**
 * 工资收回-新增
 * @return {*}
 */
export const addRetrieve = (data: object) => {
  return http.post(`/takeBacks/save`, { data })
}

/**
 * 工资收回-撤回
 * @param {string} id
 * @return {*}
 */
export const retrieveSalaryWithdraw = (id: string) => {
  return http.put(`/takeBacks/revoke/${id}`)
}

/**
 * 工资收回审核-列表
 * @return {*}
 */
export const getRetrieveVerifyList = (data: object) => {
  return http.post(`/takeBacks/checkPage`, { data })
}

/**
 * 工资收回审核-审核通过
 * @return {*}
 */
export const verifyWageRetrieve = (id: string) => {
  return http.put(`/takeBacks/check/${id}`)
}
