/*
 * @Author: bowen
 * @Date: 2023-03-19 11:26:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 16:18:16
 * @Description: 办件进度
 */
import { http } from '@/utils/http'

/**
 * @description: 数据
 * @param {*}
 * @return {*}
 */
export const getList = (data): Promise<any> => {
  return http.post(`/dealSecondHandles/list/${data.dealId}`)
}

/**
 * @description: 获取办件状态
 * @param {*}
 * @return {*}
 */
export const getStatus = (data): Promise<any> => {
  return http.get(`dealSecondHandles/getHandleStatus/${data.dealId}`)
}

/**
 * @description: 设置产权专员
 * @param {*}
 * @return {*}
 */
export const setPropertyRightsCommissioner = (data): Promise<any> => {
  return http.put(
    `/dealSecondHandles/updatePropertyRightUser/${data.dealId}/${data.version}/${data.userId}`,
  )
}

/**
 * @description: 设置贷款专员
 * @param {*}
 * @return {*}
 */
export const setLoanOfficer = (data): Promise<any> => {
  return http.put(
    `/dealSecondHandles/updateLoansUser/${data.dealId}/${data.version}/${data.userId}`,
  )
}

/**
 * @description: 保存
 * @param {*}
 * @return {*}
 */
export const save = (data): Promise<any> => {
  return http.post(`/dealSecondHandles/`, { data })
}

// /**
//  * @description: 更新(废弃 更新使用保存口)
//  * @param {*}
//  * @return {*}
//  */
// export const update = (data): Promise<any> => {
//   return http.put(`/dealSecondHandles/${data.dealId}/${data.version}`, { data })
// }

/**
 * @description: 完成操作
 * @param {*}
 * @return {*}
 */
export const complete = (data): Promise<any> => {
  return http.put(`/dealSecondHandles/complete/${data.id}/${data.version}`, {
    data,
  })
}

/**
 * @description: 设置为无办件
 * @param {*}
 * @return {*}
 */
export const setNoPaperwork = (data): Promise<any> => {
  return http.put(`/dealSecondHandles/setNoPaperwork/${data.dealId}`)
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
  return http.post(`/dealSecondHandles/init/${data.dealId}/${data.templateId}`)
}

/**
 * @description: 编辑流程前反显
 * @param {*}
 * @return {*}
 */
export const beforeEditPreview = (data): Promise<any> => {
  return http.post(`/dealSecondHandles/list/${data.dealId}`)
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
  return http.get(`/dealSeconds/handle/button/${data.dealId}`)
}
