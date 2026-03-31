/*
 * @Description: 房源部分-新房二手房其余菜单
 * @Date: 2023-02-09 20:08:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:11:24
 * @FilePath: \juyao-platform\src\api\house\otherApi.ts
 */
import { http } from '@/utils/http'
// ---------------------------------楼盘字典纠错
/**
 * @description: 楼盘字典纠错-列表
 * @param {*} data
 * @return {*}
 */
export const houseErrorCorrectionsList = async (data): Promise<IResponse> => {
  return http.post(`/houseErrorCorrections/page`, { data })
}
/**
 * @description: 楼盘字典纠错-新增
 * @param {*} data
 * @return {*}
 */
export const houseErrorCorrections = async (data): Promise<IResponse> => {
  return http.post(`/houseErrorCorrections`, { data })
}
/**
 * @description: 楼盘字典纠错-撤回
 * @param {*} data
 * @return {*}
 */
export const recall = async (id, version): Promise<IResponse> => {
  return http.put(`/houseErrorCorrections/recall/${id}/${version}`)
}
/**
 * @description: 楼盘字典纠错-删除
 * @param {*} data
 * @return {*}
 */
export const deleteErrorCorrections = async (id, version): Promise<IResponse> => {
  return http.delete(`/houseErrorCorrections/${id}/${version}`)
}
/**
 * @description: 楼盘字典纠错-详情
 * @param {*} data
 * @return {*}
 */
export const houseErrorCorrectionsDetail = async (id): Promise<IResponse> => {
  return http.get(`/houseErrorCorrections/${id}`)
}

// ----------------------------------------------业务审核
/**
 * @description: 业务审核-列表
 * @param {*} data
 * @return {*}
 */
export const houseSecondAuditsPage = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondAudits/page`, { data })
}
/**
 * @description: 业务审核-通过
 * @param {*} data
 * @return {*}
 */
export const houseSecondAuditsPass = async (id, version): Promise<IResponse> => {
  return http.put(`/houseSecondAudits/pass/${id}/${version}`)
}
/**
 * @description: 业务审核-驳回
 * @param {*} data
 * @return {*}
 */
export const houseSecondAuditsReject = async (id, version, data): Promise<IResponse> => {
  return http.put(`/houseSecondAudits/reject/${id}/${version}`, { data })
}

// -------------------------------------------业务申请记录
/**
 * @description: 业务申请记录-列表
 * @param {*} data
 * @return {*}
 */
export const pageMyData = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondAudits/pageMyData`, { data })
}

// -------------------------------------------删除记录
/**
 * @description: 删除记录-列表
 * @param {*} data
 * @return {*}
 */
export const deleteHouseRecordPage = async (data): Promise<IResponse> => {
  return http.post(`/deleteHouseRecord/page`, { data })
}

// -------------------------------------------房源收藏
/**
 * @description: 收藏夹-列表
 * @param {*} data
 * @return {*}
 */
export const favoriteTab = async (): Promise<IResponse> => {
  return http.get(`/houseSecondFavorites/favoriteTab`)
}
/**
 * @description: 收藏夹-删除
 * @param {*} data
 * @return {*}
 */
export const houseSecondFavorites = async (id, version): Promise<IResponse> => {
  return http.delete(`/houseSecondFavorites/${id}/${version}`)
}
/**
 * @description: 收藏夹-新增
 * @param {*} data
 * @return {*}
 */
export const houseSecondFavoritesAdd = async (favoriteName): Promise<IResponse> => {
  return http.post(`/houseSecondFavorites/${favoriteName}`)
}
/**
 * @description: 收藏夹-编辑
 * @param {*} data
 * @return {*}
 */
export const houseSecondFavoritesEdit = async (id, version, favoriteName): Promise<IResponse> => {
  return http.put(`/houseSecondFavorites/${id}/${version}/${favoriteName}`)
}
/**
 * @description: 收藏夹-房源列表
 * @param {*} data
 * @return {*}
 */
export const collectionList = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondInfoFavorite/page`, { data })
}
/**
 * @description: 收藏夹-取消收藏房源
 * @param {*} data
 * @return {*}
 */
export const delCollectionOfHouses = async (houseSecondInfoFavoriteId, version): Promise<IResponse> => {
  return http.delete(`/houseSecondInfoFavorite/delCollectionOfHouses/${houseSecondInfoFavoriteId}/${version}`)
}

// -------------------------------------------楼盘字典纠错
// 楼盘字典纠错-新增纠错
export const addCheckBuildingError = (data: object) => {
  return http.post(`/houseErrorCorrections`, { data })
}

// 楼盘字典纠错-根据id获取纠错信息
export const getCheckBuildingErrorInfo = (listId) => {
  return http.get(`/houseErrorCorrections/${listId}`)
}

// 楼盘字典纠错-更新纠错信息
export const updateCheckBuildingError = (id: string, version: number, data: object) => {
  return http.put(`/houseErrorCorrections/${id}/${version}`, { data })
}

// -------------------------------------------VR审核
// 楼盘字典纠错-新增纠错
export const vrInfoList = (data: object) => {
  return http.post(`/vrSecond/page`, { data })
}
