/*
 * @Author: bowen
 * @Date: 2023-03-19 11:26:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 09:18:42
 * @Description: 办件进度 直接使用二手的就可以
 */
import { http } from '@/utils/http'

/**
 * @description: 数据
 * @param {*}
 * @return {*}
 */
export const getList = (data): Promise<any> => {
  return http.post(`/dealFinanceHandles/list/${data.dealId}`)
}

/**
 * @description: 获取办件状态
 * @param {*}
 * @return {*}
 */
export const getStatus = (data): Promise<any> => {
  return http.get(`dealFinanceHandles/getHandleStatus/${data.dealId}`)
}

/**
 * @description: 设置贷款专员
 * @param {*}
 * @return {*}
 */
export const setLoanOfficer = (data): Promise<any> => {
  return http.put(
    `/dealFinanceHandles/updateLoansUser/${data.dealId}/${data.version}/${data.userId}`,
  )
}

/**
 * @description: 保存
 * @param {*}
 * @return {*}
 */
export const save = (data): Promise<any> => {
  return http.post(`/dealFinanceHandles/`, { data })
}

/**
 * @description: 完成操作
 * @param {*}
 * @return {*}
 */
export const complete = (data): Promise<any> => {
  return http.put(`/dealFinanceHandles/complete/${data.id}/${data.version}`, {
    data,
  })
}

/**
 * @description: 设置为无办件
 * @param {*}
 * @return {*}
 */
export const setNoPaperwork = (data): Promise<any> => {
  return http.put(`/dealFinanceHandles/setNoPaperwork/${data.dealId}`)
}

/**
 * @description: 获取模板
 * @param {*}
 * @return {*}
 */
export const getTemplate = (data): Promise<any> => {
  return http.post(`/dealConfigFlows/list?dealType=${data.dealType}`)
}

/**
 * @description: 获取模板详情列表
 * @param {*}
 * @return {*}
 */
export const getTemplateDetail = (data): Promise<any> => {
  return http.post(`/dealFinanceHandles/init/${data.dealId}/${data.templateId}`)
}

/**
 * @description: 编辑流程前反显
 * @param {*}
 * @return {*}
 */
export const beforeEditPreview = (data): Promise<any> => {
  return http.post(`/dealFinanceHandles/list/${data.dealId}`)
}

/**
 * @description: 获取步骤节点
 * @param {*} id:模板id
 * @return {*}
 */
export const getStepNode = (data): Promise<any> => {
  return http.get(`/dealConfigFlows/detail/${data.id}`)
}
/**
 * @description: 办件进度按钮权限
 * @param {*}
 * @return {*}
 */
export const progressBtnPerm = (data): Promise<any> => {
  return http.get(`/deal/finances/handle/button/${data.dealId}`)
}
