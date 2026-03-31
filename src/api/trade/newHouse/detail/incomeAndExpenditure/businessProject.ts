/*
 * @Author: bowen
 * @Date: 2023-03-16 08:32:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-23 19:23:19
 * @Description: 收支统计-业务项目单
 */
import { http } from '@/utils/http'

/**
 * @description: 业务项目单列表
 * @param {*} data
 * @return {*}
 */
export const BusinessProjectSheetsList = async (data): Promise<IResponse> => {
  return http.get(`/vouchers/news/business/${data.dealId}`)
}

/**
 * @description: 业务项目单新增(佣金规则列表)
 * @param {*} data OverdueEnum
 * @return {*}
 */
export const businessProjectListWithRuleList = async (data: {
  houseId: string
  overdue: number
}): Promise<IResponse> => {
  return http.post(`/houseNewsCommissionRuleCompanys/store/list`, {
    data,
  })
}

/**
 * @description: 业务项目单新增(佣金规则)
 * @param {*} data
 * @return {*}
 */
export const saveBusinessProjectListWithRule = async (
  data,
): Promise<IResponse> => {
  return http.post(`/vouchers/news/business/${data.dealId}/${data.ruleId}`)
}

/**
 * @description: 业务项目单新增(金额)
 * @param {*} data
 * @return {*}
 */
export const saveBusinessProjectListWithAmount = async (
  data,
): Promise<IResponse> => {
  return http.post(`/vouchers/news/business/${data.dealId}`, {
    data,
  })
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
    `/vouchers/list/news/${data.dealId}/${data.businessId}?voucherType=${data.voucherType}`,
  )
}
