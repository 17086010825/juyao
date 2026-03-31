/*
 * @Author: bowen
 * @Date: 2022-09-27 13:12:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 13:12:06
 * @Description: file content
 */
// ==================== 二手房 ==================== //

import { request } from './export'

// 合同列表
export const dealSecondList = (obj) => {
  return request({
    url: '/dealSecond/list',
    method: 'post',
    data: obj,
  })
}

// 搜索条件
export const secondSearch = () => {
  return request({
    url: '/dealSecond/searchCondition',
    method: 'get',
  })
}

// 新增合同
export const dealSecondSave = (obj) => {
  return request({
    url: '/dealSecond/save',
    method: 'post',
    data: obj,
  })
}

// 修改合同
export const dealSecondUpdate = (obj) => {
  return request({
    url: '/dealSecond/update',
    method: 'put',
    data: obj,
  })
}
// 修改校验
export const delSecondUpdateCheck = (id, type) => {
  return request({
    url: `/dealSecond/updateCheck/${id}/${type}`,
    method: 'get',
  })
}

// 修改信息获取
export const dealSecondInfo = (dealId) => {
  return request({
    url: `/dealSecond/info/${dealId}`,
    method: 'get',
  })
}

// 审核
export const secondPdfCheck = (obj) => {
  return request({
    url: '/dealSecond/pdf/check',
    method: 'put',
    params: obj,
  })
}

// 反审核
export const secondPdfReverse = (obj) => {
  return request({
    url: '/dealSecond/pdf/reverseCheck',
    method: 'put',
    params: obj,
  })
}

// 成交日志枚举
export const dealLogPreEnum = () => {
  return request({
    url: '/dealLogPre/enum',
    method: 'get',
  })
}

// 成交日志
export const dealLogPreList = (obj) => {
  return request({
    url: '/dealLogPre/list/page',
    method: 'post',
    data: obj,
  })
}
// 成交日志新
export const businessLogList = (obj) => {
  return request({
    // url: '/dealLogPre/list/page',
    url: '/businessLog/list',
    method: 'post',
    data: obj,
  })
}
// 成交日志枚举新
export const businessLogEnum = (type) => {
  return request({
    // url: '/dealLogPre/enum',
    url: `/businessLog/secondAndLease/enum/${type}`,
    method: 'get',
  })
}

// 日志类型枚举新
export const busSourceTypeEnum = () => {
  return request({
    // url: '/dealLogPre/enum',
    url: '/businessLog/busSourceType/enum',
    method: 'get',
  })
}

// ==================== 租赁 ==================== //
// 全部导出
export const leaseExport = (obj) => {
  return request({
    url: '/dealLease/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 合同列表
export const dealLeaseList = (obj) => {
  return request({
    url: '/dealLease/list',
    method: 'post',
    data: obj,
  })
}

// 搜索条件
export const dealLeaseSearchCondition = () => {
  return request({
    url: '/dealLease/searchCondition',
    method: 'get',
  })
}

// 审核
export const leasePdfCheck = (obj) => {
  return request({
    url: '/dealLease/pdf/check',
    method: 'put',
    params: obj,
  })
}

// 反审核
export const leasePdfReverse = (obj) => {
  return request({
    url: '/dealLease/pdf/reverseCheck',
    method: 'put',
    params: obj,
  })
}

// 限时包销全部导出
export const limitExport = (obj) => {
  return request({
    url: '/dealTimeLimit/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 闪卖全部导出
export const flashExport = (obj) => {
  return request({
    url: '/dealFlash/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 中介全部导出
export const agencyExport = (obj) => {
  return request({
    url: '/dealFlashAgency/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 租赁日志
export const leaseLogList = (data) => {
  return request({
    url: '/dealLogLease/list/page',
    method: 'post',
    data,
  })
}

// 租赁枚举
export const leaseLogEnum = () => {
  return request({
    url: '/dealLogLease/enum',
    method: 'get',
  })
}

// 金融全部导出
export const financialExport = (obj) => {
  return request({
    url: '/financeContract/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 一手全部导出
export const oneHandExport = (obj) => {
  return request({
    url: '/dealsNewHouse/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 报备全部
export const reportedExport = (obj) => {
  return request({
    url: '/appHouse/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 30,
  })
}

// 特殊审核列表
export const getSpecialVerifyList = (data) => {
  return request({
    url: '/sec/costPay/findSpecialList',
    method: 'post',
    data,
  })
}
