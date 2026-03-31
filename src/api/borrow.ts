/*
 * @Author: bowen
 * @Date: 2022-09-26 09:46:11
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:14:26
 * @Description: 借款管理
 */
// ==================== 借款管理 ==================== //

import { request } from './export'

// 列表
export const loanList = (data) => {
  return request({
    url: `/capitalLoans/page`,
    method: 'post',
    data,
  })
}

// 回显
export const loanSee = (data) => {
  return request({
    url: `/capitalLoans/${data.id}`,
    method: 'get',
  })
}

// 保存
export const loanSave = (data) => {
  return request({
    url: `/capitalLoans`,
    method: 'post',
    data,
  })
}

// 修改
export const loanUpdate = (data) => {
  return request({
    url: `/capitalLoans/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 审核
export const loanStatus = (params) => {
  return request({
    url: `/capitalLoans/check/${params.id}/${params.version}`,
    method: 'put',
  })
}

// 删除
export const loanDelete = (row) => {
  return request({
    url: `/capitalLoans/${row.id}/${row.version}`,
    method: 'delete',
  })
}

// 借款列表导出全部
export const capitalLoanExport = (obj) => {
  return request({
    url: '/capitalLoans/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// ==================== 还款管理 ==================== //
// 列表
export const paymentList = (data) => {
  return request({
    url: `/capitalRepayments/page`,
    method: 'post',
    data,
  })
}

// 保存
export const paymentSave = (data) => {
  return request({
    url: `/capitalRepayments`,
    method: 'post',
    data,
  })
}

// 修改
export const paymentUpdate = (data) => {
  return request({
    url: `/capitalRepayments/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 审核
export const paymentStatus = (params) => {
  return request({
    url: `/capitalRepayments/check/${params.id}/${params.version}`,
    method: 'put',
    params,
  })
}

// 删除
export const paymentDelete = ({ id, version }) => {
  return request({
    url: `/capitalRepayments/${id}/${version}`,
    method: 'delete',
  })
}

// 付款
export const capitalLoanPayment = (data) => {
  return request({
    url: `/capitalLoans/pay/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 反审核
export const noStatus = ({ id, version }) => {
  return request({
    url: `/capitalLoans/noCheck/${id}/${version}`,
    method: 'put',
  })
}

// 还款列表导出全部
export const capitalRepaymentExport = (obj) => {
  return request({
    url: '/capitalRepayments/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// 借款作废
export const loanDestroy = ({ id, version }) => {
  return request({
    url: `/capitalLoans/toVoid/${id}/${version}`,
    method: 'put',
  })
}
