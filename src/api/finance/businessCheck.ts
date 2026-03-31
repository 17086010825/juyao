/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-23 10:49:41
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-16 11:11:34
 */
import { http } from '@/utils/http'
/**
 * @description: 业务审核
 * @param {*} data
 * @return {*}
 */
// 成本项目单审核-分页
export const vouchersCheckCostsPage = (data) =>
  http.post(`vouchers/check/costs/page`, { data })
// 成本项目单审核-详情/回显
export const vouchersCheckCostsDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotCostDetail/${data.id}`)
// 成本项目单审核-详情/回显2
export const vouchersCheckCostsById = (data) =>
  http.get(`/vouchers/check/costs/costStatistics/${data.id}`)
// 成本项目单审核-审核通过
export const vouchersCheckCostsPass = (data) =>
  http.put(`vouchers/check/costs/checkAdopt/${data.dealId}`, { data })
//---
// 成本项目付款单审核-分页
export const vouchersCheckCostPaysPage = (data) =>
  http.post(`vouchers/check/costPays/page`, { data })
// 成本项目付款单审核-详情
export const vouchersSnapshotCostPayDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotCostPayDetail/${data.id}`)
// 成本项目付款单审核-详情2
export const vouchersCostStatisticsById = (data) =>
  http.get(`/vouchers/check/costPays/costStatistics/${data.id}`)
// 成本项目单付款单审核-审核通过
export const vouchersCheckAdoptPass = (data) =>
  http.put(`vouchers/check/costPays/checkAdopt/${data.dealId}`, { data })
//---
// 定金返还单审核-分页
export const vouchersCheckDepositReturnsPage = (data) =>
  http.post(`vouchers/check/depositReturns/page`, { data })
// 定金返还单审核-详情
export const vouchersSnapshotDepositReturnDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotDepositReturnDetail/${data.id}`)

// 增加流水号
export const vouchersAppendWater = (data) =>
  http.put(
    `/vouchers/pays/appendWater/${data.recordId}/${data.version}/${data.voucherWater}`,
  )

// 定金返还单审核-审核通过
export const vouchersDepositReturnsCheckAdoptPass = (data) =>
  http.put(`vouchers/check/depositReturns/checkAdopt/${data.dealId}`, { data })

// 退款单审核-分页
export const vouchersCheckRefundsPage = (data) =>
  http.post(`vouchers/check/refunds/page`, { data })

// 退款单审核-详情
export const generateSnapshotRefundDetail = (data) =>
  http.get(`/vouchers/snapshots/snapshotRefundDetail/${data.id}`)

// 退款单审核-审核通过
export const adoptedDealCostsPass = (data) =>
  http.put(`vouchers/check/refunds/checkAdopt/${data.dealId}`, { data })
