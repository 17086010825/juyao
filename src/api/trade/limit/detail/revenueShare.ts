/*
 * @Author: bowen
 * @Date: 2023-03-19 09:19:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-12 09:55:17
 * @Description: 投资及分润管理
 */
import { http } from '@/utils/http'

/**
 * @description: 投资及分润列表
 * @param {*}
 * @return {*}
 */
export const investmentProfitsList = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryInvestOverview?dealId=${data.dealId}`,
  )
}
/**
 * @description: 设置投资人前反显
 * @param {*}
 * @return {*}
 */
export const previewBeforeSettingUpInvestors = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryInvestStaff?dealId=${data.dealId}`,
  )
}

/**
 * @description: 设置投资人
 * @param {*}
 * @return {*}
 */
export const settingUpInvestors = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInvest/setInvestStaff/${data.dealId}`, {
    data: data.list,
  })
}

/**
 * @description: 新增投资单收款单
 * @param {*}
 * @return {*}
 */
export const investors = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInvest/addInvest`, {
    data,
  })
}

/**
 * @description: 投资单收款单修改前反显
 * @param {*}
 * @return {*}
 */
export const investorsBeforeEditPreview = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryEditInvestDetail?voucherId=${data.voucherId}`,
  )
}

/**
 * @description: 修改投资单收款单
 * @param {*}
 * @return {*}
 */
export const investorsEdit = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInvest/editInvest`, {
    data,
  })
}

/**
 * @description: 新增投资返还单前反显
 * @param {*}
 * @return {*}
 */
export const previewBeforeInvestmentReturnForms = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryAddReturnDetail?investId=${data.investId}`,
  )
}

/**
 * @description: 新增投资返还单
 * @param {*}
 * @return {*}
 */
export const saveInvestmentReturnForms = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInvest/addReturn`, {
    data,
  })
}

/**
 * @description: 投资单返还单修改前反显
 * @param {*}
 * @return {*}
 */
export const InvestmentReturnFormsBeforeEditPreview = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryEditReturnDetail?voucherId=${data.voucherId}`,
  )
}

/**
 * @description: 修改投资单返还单
 * @param {*}
 * @return {*}
 */
export const InvestmentReturnFormsEdit = (data): Promise<any> => {
  return http.post(`/dealLimitFlashInvest/editReturn`, {
    data,
  })
}

/**
 * @description: 投资记录列表
 * @param {*}
 * @return {*}
 */
export const investmentRecordList = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/queryInvestRecord?dealId=${data.dealId}`,
  )
}

/**
 * @description: 投资记录列表-撤回
 * @param {*}
 * @return {*}
 */
export const investmentRecordWithDrawn = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/revocation?voucherId=${data.voucherId}`,
  )
}

/**
 * @description: 投资记录列表-作废
 * @param {*}
 * @return {*}
 */
export const investmentRecordNullify = (data): Promise<any> => {
  return http.get(
    `/dealLimitFlashInvest/cancellation?voucherId=${data.voucherId}`,
  )
}
