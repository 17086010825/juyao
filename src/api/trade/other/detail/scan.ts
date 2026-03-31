/*
 * @Author: bowen
 * @Date: 2023-03-12 11:23:02
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 14:04:50
 * @Description: 文件扫描件
 */

import { http } from '@/utils/http'

/**
 * @description: 列表
 * @param {*} data
 * @return {*}
 */
export const getList = async (data): Promise<IResponse> => {
  return http.post(`/deal/files/other/list`, { data })
}

/**
 * @description: 新增
 * @param {*} data
 * @return {*}
 */
export const createData = async (data): Promise<IResponse> => {
  return http.post(`/deal/files/other/${data.dealId}`, { data: data.list })
}

/**
 * @description: 删除
 * @param {*} data
 * @return {*}
 */
export const deleteData = async (data): Promise<IResponse> => {
  return http.delete(`/deal/files/other/delete/${data.fileId}`)
}

/**
 * @description: 批量删除
 * @param {*} data
 * @return {*}
 */
export const deletesData = async (data): Promise<IResponse> => {
  return http.delete(`/deal/files/other/deletes?dealFilesIds=${data.ids}`)
}

/**
 * @description: 获取文件扫描件类型
 * @param {*} data
 * @return {*}
 */
export const getType = async (): Promise<IResponse> => {
  return http.get(`/deal/files/other/types`)
}

/**
 * @description: 是否展示上传按钮
 * @param {*} data
 * @return {*}
 */
export const izShowBtn = async (data): Promise<IResponse> => {
  return http.get(`/deal/files/other/button/${data.dealId}`)
}
