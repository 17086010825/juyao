/*
 * @Author: bowen
 * @Date: 2022-11-08 16:46:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:06:42
 * @Description: file content
 */
import { http } from '@/utils/http'

/**
 * @description: 楼盘动态标签
 * @param {*} data
 * @return {*}
 */
export const dynamicTagList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsDynamics/label/${data.houseId}`)
}

/**
 * @description: 楼盘动态查询
 * @param {*} data
 * @return {*}
 */
export const searchBuildingDynamic = async (data: { houseId: string; type?: string | number }): Promise<IResponse> => {
  return http.post(`/houseNewsDynamics/type?houseId=${data.houseId}&type=${data.type}`)
}

/**
 * @description: 批次查询楼盘动态
 * @param {*} data
 * @return {*}
 */
export const searchBuildingDynamicFromBatch = async (data: { houseId: string; batch?: string }): Promise<IResponse> => {
  return http.post(`/houseNewsDynamics/batch`, { params: data })
}
