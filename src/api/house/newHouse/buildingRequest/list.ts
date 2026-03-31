/*
 * @Author: bowen
 * @Date: 2022-11-11 08:51:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:05:38
 * @Description: 建盘申请
 */
import { http } from '@/utils/http'

/**
 * @description: 列表
 * @param {*} data
 * @return {*}
 */
export const buildingRequestList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCreateApplys/list`, { data })
}

/**
 * @description: 保存
 * @param {*} data
 * @return {*}
 */
export const buildingRequestSave = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCreateApplys/`, { data })
}

/**
 * @description: 删除
 * @param {*} data
 * @return {*}
 */
export const buildingRequestDelete = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsCreateApplys/${data.id}/${data.version}`)
}

/**
 * @description: 提交申请
 * @param {*} data
 * @return {*}
 */
export const buildingRequestSubmit = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCreateApplys/submitCheck/${data.id}/${data.version}`)
}

/**
 * @description: 撤销申请
 * @param {*} data
 * @return {*}
 */
export const buildingRequestCancel = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCreateApplys/cancelApply/${data.id}/${data.version}`)
}

/**
 * @description: 查看
 * @param {*} data
 * @return {*}
 */
export const buildingRequestDetail = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsCreateApplys/${data.id}`)
}
