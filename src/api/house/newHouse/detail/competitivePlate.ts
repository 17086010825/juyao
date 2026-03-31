/*
 * @Author: bowen
 * @Date: 2022-10-26 11:00:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:06:27
 * @Description: file content
 */
import { http } from '@/utils/http'

/**
 * @description: 已选择竞品盘列表
 * @param {*} data
 * @return {*}
 */
export const competitivePlateList = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsCompetitors/list/${data.houseId}/${data.showType}`)
}

/**
 * @description: 保存竞品盘
 * @param {*} data
 * @return {*}
 */
export const saveCompetitivePlate = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCompetitors/`, { data })
}

/**
 * @description: 删除竞品盘
 * @param {*} data
 * @return {*}
 */
export const deleteCompetitivePlate = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsCompetitors/${data.id}/${data.version}`)
}

/**
 * @description: 选择竞品盘列表
 * @param {*} data
 * @return {*}
 */
export const competitivePlateChoseList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsCompetitors/competitorPageData`, { data })
}

/**
 * @description: 竞品盘使用设置 (0住房宝竞品盘, 2.公司竞品盘)
 * @param {*} data
 * @return {*}
 */
export const setCompetitivePlate = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsCompetitors/updateShow/${data.houseId}/${data.showType}/${data.version}`)
}

/**
 * @description: 查询竞品盘
 * @param {*} data
 * @return {*}
 */
export const queryCompetitivePlate = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsCompetitors/flagCompetitor/${data.houseId}`)
}
