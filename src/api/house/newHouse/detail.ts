/*
 * @Author: bowen
 * @Date: 2022-11-07 09:07:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:08:46
 * @Description: file content
 */
import { http } from '@/utils/http'

/**
 * @description: 查询销售信息 (住房宝+商户)
 * @param {*} data
 * @return {*}
 */
export const saleAllInfo = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsInfoMarkets/allMarker/${data.houseId}`)
}

/**
 * @description: 隐藏/取消隐藏 住房宝 信息
 * @param {*} data
 * @return {*}
 */
export const hiddenZFBInfo = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/saleInfoHidden`, { data })
}

/**
 * @description: 户型图
 * @param {*} data
 * @return {*}
 */
export const layoutList = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsHouseTypeMapDetails/${data.houseId}`)
}

/**
 * @description:楼盘图片
 * @param {*} data
 * @return {*}
 */
export const buildingImageList = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsImages/list/${data.houseId}`)
}

/**
 * @description:户室标签查询
 * @param {*} data
 * @return {*}
 */
export const searchHouseTypeTag = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsSandMapTungs/${data.houseId}`)
}

/**
 * @description:条件查询沙盘坐标
 * @param {*} data
 * @return {*}
 */
export const searchSandboxPosition = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsSandMapTungs/list`, { data })
}

/**
 * @description:查询座栋列表以及状态位
 * @param {*} data
 * @return {*}
 */
export const searchSandboxList = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsSandMapTungs/tung/list`, { data })
}

/**
 * @description:座栋详情信息
 * @param {*} data
 * @return {*}
 */
export const searchSandboxDetail = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsSandMapTungs/tung/detail/${data.tungCode}`, { data })
}

/**
 * @description:查询报备带看规则
 * @param {*} data
 * @return {*}
 */
export const reportRulesList = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsInfos/rule/customer/${data.houseId}`)
}

/**
 * @description:电子合同列表
 * @param {*} data
 * @return {*}
 */
export const electronicContractsList = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsElectronDeals/${data.houseId}`)
}

/**
 * @description:保存 电子合同
 * @param {*} data
 * @return {*}
 */
export const saveElectronicContracts = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsElectronDeals`, { data })
}

/**
 * @description:删除 电子合同
 * @param {*} data
 * @return {*}
 */
export const deleteElectronicContracts = async (data): Promise<IResponse> => {
  return http.delete(`/houseNewsElectronDeals/${data.id}/${data.version}`)
}

/**
 * @description: 修改特色回显
 * @param {*} data
 * @return {*}
 */
export const searchEditFeatured = async (data): Promise<IResponse> => {
  return http.get(`/houseNewsInfos/feature/${data.id}`)
}

/**
 * @description: 修改保存特色
 * @param {*} data
 * @return {*}
 */
export const saveFeatured = async (data): Promise<IResponse> => {
  return http.put(`/houseNewsInfos/feature/${data.id}/${data.version}`, { data: data.checkList })
}

/**
 * @description: 保存销售信息
 * @param {*} data
 * @return {*}
 */
export const saveSaleInfo = async (data): Promise<IResponse> => {
  return http.post(`/houseNewsInfoMarkets/${data.houseId}`, { data })
}
