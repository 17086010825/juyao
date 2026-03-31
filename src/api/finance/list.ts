/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-04-03 13:58:08
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 20:22:50
 */
import { http } from '@/utils/http'
/**
 * @description: 财务-序时簿
 * @param {*} data
 * @return {*}
 */
// 业务项目单-分页
export const vouchersBooksBusinessPageData = (data) =>
  http.post(`vouchers/books/businessPageData`, { data })
// 业务收款单-分页
export const vouchersBooksCollectionPageData = (data) =>
  http.post(`vouchers/books/collectionPageData`, { data })
// 定金保管单-分页
export const vouchersBooksDepositPageData = (data) =>
  http.post(`vouchers/books/depositPageData`, { data })
// 定金返还单-分页
export const vouchersBooksDepositReturnPageData = (data) =>
  http.post(`vouchers/books/depositReturnPageData`, { data })
// 成本项目单-分页
export const vouchersBooksCostPageData = (data) =>
  http.post(`vouchers/books/costPageData`, { data })
// 成本付款单-分页
export const vouchersBooksCostPayPageData = (data) =>
  http.post(`vouchers/books/costPayPageData  `, { data })
// 退款单-分页
export const vouchersBooksRefundPageData = (data) =>
  http.post(`vouchers/books/refundPageData`, { data })
// 垫佣-分页
export const vouchersBooksAdvancePageData = (data) =>
  http.post(`vouchers/books/advancePageData`, { data })
// 投资收款-分页
export const vouchersBooksInvestPageData = (data) =>
  http.post(`vouchers/books/investPageData`, { data })
// 投资返还-分页
export const vouchersBooksInvestReturnPageData = (data) =>
  http.post(`vouchers/books/investReturnPageData`, { data })
// 项目明细 - list
export const dealConfigProjectsList = () =>
  http.get(`/dealConfigProjects/listByCollection`)

// 业务收款单-详情
export const vouchersSnapshotsSnapshotCollectionDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotCollectionDetail/${data.id}`)
// 业务项目单-详情
export const businessSnapshotDetail = (data) =>
  http.get(`/vouchers/snapshots/businessSnapshot/${data.id}`)

// 定金保管单-详情
export const snapshotDepositDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotDepositDetail/${data.id}`)
// 定金返还单-详情
export const snapshotDepositReturnPageDataDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotDepositReturnDetail/${data.id}`)

// 成本项目单-详情
export const snapshotCostDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotCostDetail/${data.id}`)

// 成本付款单-详情
export const snapshotCostPayDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotCostPayDetail/${data.id}`)

// 退款单-详情
export const refundPageData = (data) =>
  http.get(`/vouchers/books/refundPageData/${data.id}`)
// 投资收款单-详情
export const snapshotInvestDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotInvestDetail/${data.id}`)
// 投资返还单-详情
export const snapshotInvestReturnDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotInvestReturnDetail/${data.id}`)

/**
 * 金蝶凭证-获取一级菜单名称list
 *
 * @param {string} id
 * @return {*}
 */
export const getTokenConfigList = () => {
  return http.get(`/dealJobInfos/list`)
}

/**
 * 金蝶凭证-根据一级菜单获取list
 *
 * @param {number} code
 * @return {*}
 */
export const getConfigListByBusinessType = (code: string) => {
  return http.get(`/dealJobInfos/list/bycode/${code}`)
}

/**
 * 获取科目list
 */
export const getAccountList = () => {
  return http.get(`/dealJobInfos/account/alllist`)
}

// 根据科目名称获取科目维度信息
export const getDimension = (data: object) => {
  return http.post(`/dealJobInfos/dimension/byaccount`, { data })
}

/**
 * 金蝶凭证-更新配置
 * @param {string} id
 * @param {object} data
 * @return {*}
 */
export const updateTokenConfig = (data: object) => {
  return http.put(`/dealJobInfos/updateAll`, { data })
}
