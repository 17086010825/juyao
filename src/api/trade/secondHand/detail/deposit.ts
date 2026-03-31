/*
 * @Author: bowen
 * @Date: 2023-03-15 15:09:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-22 19:10:39
 * @Description: 定金保管返还
 */
import { http } from '@/utils/http'

/**
 * @description: 定金保管-表格统计-列表数据
 * @param {*} data
 * @return {*}
 */
export const depositStaticList = async (data): Promise<IResponse> => {
  return http.get(
    `/vouchers/second/depositReturns/depositStatistics/${data.dealId}`,
  )
}

/**
 * @description: 定金保管-列表数据
 * @param {*} data
 * @return {*}
 */
export const depositList = async (data): Promise<IResponse> => {
  return http.get(
    `/vouchers/second/depositReturns/depositLists/${data.dealId}/?voucherDepositType=${data.voucherDepositType}`,
  )
}

/**
 * @description: 定金保管-新增
 * @param {*} data
 * @return {*}
 */
export const createDepositHolding = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/second/depositReturns/saveDeposit/${data.dealId}`,
    { data },
  )
}

/**
 * @description: 定金保管-更新
 * @param {*} data
 * @return {*}
 */
export const updateDepositHolding = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/second/depositReturns/updateDeposit/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 定金保管-查看详情(快照)
 * @param {*} data
 * @return {*}
 */
export const previewDepositHoldingSnapshot = async (
  data,
): Promise<IResponse> => {
  return http.get(`/vouchers/snapshots/snapshotDepositDetail/${data.id}`)
}

/**
 * @description: 定金保管-修改前反显
 * @param {*} data
 * @return {*}
 */
export const previewDepositHolding = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/second/depositReturns/depositById/${data.id}`)
}

/**
 * @description: 单据类型
 * @param {*} data
 * @return {*}
 */
export const getReceiptsType = async (): Promise<IResponse> => {
  return http.get(`/vouchers/deposit/voucherType`)
}

/**
 * @description: 单据撤回
 * @param {*} data
 * @return {*}
 */
export const retract = async (data): Promise<IResponse> => {
  return http.put(`/vouchers/retract/${data.dealId}/${data.id}/${data.version}`)
}

/**
 * @description: 单据作废
 * @param {*} data
 * @return {*}
 */
export const repealed = async (data): Promise<IResponse> => {
  return http.put(`/vouchers/toVoid/${data.dealId}/${data.id}/${data.version}`)
}

/**
 * @description: 定金返还-新增前查询定金保管数据
 * @param {*} data
 * @return {*}
 */
export const searchHoldingDataBeforeCreateDepositReceipts = async (
  data,
): Promise<IResponse> => {
  return http.get(
    `/vouchers/second/depositReturns/depositReturnStatistics/${data.dealId}`,
  )
}

/**
 * @description: 定金返还-新增
 * @param {*} data
 * @return {*}
 */
export const createDepositReceipts = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/second/depositReturns/saveDepositReturn/${data.dealId}`,
    { data },
  )
}

/**
 * @description: 定金保管-修改前反显
 * @param {*} data
 * @return {*}
 */
export const previewDepositReceipts = async (data): Promise<IResponse> => {
  return http.get(
    `/vouchers/second/depositReturns/depositReturnById/${data.id}`,
  )
}

/**
 * @description: 定金返还-更新
 * @param {*} data
 * @return {*}
 */
export const updateDepositReceipts = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/second/depositReturns/updateDepositReturn/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}
