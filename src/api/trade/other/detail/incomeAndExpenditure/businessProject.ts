/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 14:57:07
 * @Description: 收支统计-业务项目单
 */
import { http } from '@/utils/http'

/**
 * @description: 业务项目单列表
 * @param {*} data
 * @return {*}
 */
export const BusinessProjectSheetsList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/other/business/${data.dealId}`)
}

/**
 * @description: 业务项目单新增时默认费用明细列表
 * @param {*} data dealType 取枚举 DealTypeEnum
 * @return {*}
 */
export const defaultFeeList = async (data: {
  dealType: number
}): Promise<IResponse> => {
  return http.get(
    `/dealConfigProjects/default/listByDealTypeAndFlagCollection/${data.dealType}`,
  )
}
/**
 * @description: 业务项目单新增时点击添加费用 左侧选择项目的列表
 * @param {*} data dealType 取枚举 DealTypeEnum
 * @return {*}
 */
export const projectList = async (data: {
  dealType: number
}): Promise<IResponse> => {
  return http.get(
    `/dealConfigProjects/listByDealTypeAndFlagCollection/${data.dealType}`,
  )
}

/**
 * @description: 业务项目单新增
 * @param {*} data
 * @return {*}
 */
export const saveBusinessProjectList = async (data): Promise<IResponse> => {
  return http.post(`/vouchers/other/business/${data.dealId}`, { data })
}

/**
 * @description: 业务项目单修改
 * @param {*} data
 * @return {*}
 */
export const updateBusinessProjectList = async (data): Promise<IResponse> => {
  return http.put(
    `/vouchers/other/business/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}

/**
 * @description: 业务项目单 查看(修改前反显)
 * @param {*} data
 * @return {*}
 */
export const previewBusinessProjectList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/other/business/byIdBusiness/${data.id}`)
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
    `/vouchers/list/other/${data.dealId}/${data.businessId}?voucherType=${data.voucherType}`,
  )
}
