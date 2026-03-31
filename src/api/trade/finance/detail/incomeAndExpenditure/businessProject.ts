/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 16:56:54
 * @Description: 收支统计-业务项目单
 */
import { http } from '@/utils/http'

/**
 * @description: 业务项目单列表
 * @param {*} data
 * @return {*}
 */
export const BusinessProjectSheetsList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/finance/business/${data.dealId}`)
}

/**
 * @description: 业务项目单新增
 * @param {*} data
 * @return {*}
 */
export const saveBusinessProjectList = async (data): Promise<IResponse> => {
  return http.post(
    `/vouchers/finance/business/${data.dealId}?amount=${data.amount}`,
  )
}

/**
 * @description: 业务项目单修改
 * @param {*} data
 * @return {*}
 */
export const updateBusinessProjectList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/finance/business/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 业务项目单 查看(修改前反显)
 * @param {*} data
 * @return {*}
 */
export const previewBusinessProjectList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/finance/business/byIdBusiness/${data.id}`)
}

/**
 * @description: 业务项目单 收退款统计
 * @param {*} data
 * @return {*}
 */
export const getStaticList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/collectionAndRefundStatistics/${data.businessId}`)
}
/**
 * @description: 业务项目单 获取业绩
 * @param {*} data
 * @return {*}
 */
export const getPerformanceList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/calcPre/${data.businessId}`)
}

/**
 * @description: 业务项目单 成本统计
 * @param {*} data
 * @return {*}
 */
export const getCostStaticList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/costStatistics/${data.businessId}`)
}

/**
 * @description: 业务项目单 单据类型
 * @param {*} data
 * @return {*}
 */
export const getReceiptsType = async (): Promise<IResponse> => {
  return http.get(`/vouchers/voucherType`)
}

/**
 * @description: 业务项目单 单据
 * @param {*} data
 * @return {*}
 */
export const getReceiptsList = async (data): Promise<IResponse> => {
  return http.get(
    `/vouchers/list/finance/${data.dealId}/${data.businessId}?voucherType=${data.voucherType}`,
  )
}
