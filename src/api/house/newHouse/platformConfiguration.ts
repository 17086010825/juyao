/*
 * @Author: bowen
 * @Date: 2023-01-11 11:05:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:09:31
 * @Description: 平台配置
 */
import { http } from '@/utils/http'

/**
 * @description: 列表
 * @param {*} data
 * @return {*}
 */
export const list = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsPlatformConfigurations/list`, { data })
}

/**
 * @description: 删除
 * @param {*} data
 * @return {*}
 */
export const deleteConfig = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsPlatformConfigurations/${data.id}/${data.version}`)
}

/**
 * @description: 保存
 * @param {*} data
 * @return {*}
 */
export const saveConfig = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsPlatformConfigurations/`, { data })
}

/**
 * @description: 合作方
 * @param {*} data
 * @return {*}
 */
export const getPartnersOption = async (): Promise<IResponse> => {
  return http.get(`/houseNewsPlatformConfigurations/options`)
}
