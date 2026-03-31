/*
 * @Author: bowen
 * @Date: 2022-11-04 13:42:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:09:17
 * @Description: 一手楼盘列表
 */
import { http } from '@/utils/http'

/**
 * @description: 分页数据
 * @param {*} data
 * @return {*}
 */
export const newHouseList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsInfos/page`, { data })
}

/**
 * @description: 删除
 * @param {*} data
 * @return {*}
 */
export const deleteNewHouseListItem = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsInfos/${data.id}/${data.version}`)
}

/**
 * @description: 设置隐号报备
 * @param {*} data
 * @return {*}
 */
export const setHiddenNumber = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/hidden/${data.id}/${data.flagHidden}/${data.version}`)
}

/**
 * @description: 设置渠道
 * @param {*} data
 * @return {*}
 */
export const setChannel = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/checkWay/${data.id}/${data.checkWay}/${data.version}`)
}

/**
 * @description: 置顶
 * @param {*} data
 * @return {*}
 */
export const setTop = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/top/${data.id}/${data.version}`)
}

/**
 * @description: 取消置顶
 * @param {*} data
 * @return {*}
 */
export const setTopCancel = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/cancelTop/${data.id}/${data.version}`)
}

/**
 * @description: 上架
 * @param {*} data
 * @return {*}
 */
export const setUp = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/shelfUp/${data.id}/${data.version}`)
}

/**
 * @description: 下架
 * @param {*} data
 * @return {*}
 */
export const setDown = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/shelfDown/${data.id}/${data.version}`)
}

/**
 * @description: 特色标签
 * @param {*} data
 * @return {*}
 */
export const findFeatureCode = async (): Promise<IResponse> => {
  return http.get(`/houseNewsInfos/screen/feature`)
}

/**
 * @description: 房源详情
 * @param {*} data
 * @return {*}
 */
export const newHouseDetail = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsInfos/${data.id}`)
}

/**
 * @description: 查询行政区列表
 * @param {*} data
 * @return {*}
 */
export const findRegionList = async (data): Promise<IResponse> => {
  return http.post(`/firstFinds/listRegion`, { data })
}

/**
 * @description: 查询楼盘列表
 * @param {*} data
 * @return {*}
 */
export const findHouseList = async (data): Promise<IResponse> => {
  return http.post(`/firstFinds/listHouseNew`, { data })
}
/**
 * @description: 新房分页数据
 * @param {*} data
 * @return {*}
 */
export const newHousePage = async (data): Promise<IResponse> => {
  return http.post(`/firstFinds/first/page`, { data })
}
