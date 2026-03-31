/*
 * @Description: 房源详情按钮权限
 * @Date: 2023-01-31 16:37:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:10:58
 * @FilePath: \juyao-platform\src\api\house\second\operate.ts
 */
import { http } from '@/utils/http'

/**
 * @description: 淘宝前验证
 * @param {*} id
 * @return {*}
 */
export const taobaoFrontVerify = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/taobaoFrontVerify/${id}`)
}
/**
 * @description: 直接淘宝
 * @param {*} id
 * @return {*}
 */
export const directTaobao = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/directTaobao/${id}`)
}
/**
 * @description: 修改后淘宝
 * @param {*} id
 * @return {*}
 */
export const editTaobao = async (data): Promise<IResponse> => {
  return http.put(`/houseSecondOperation/editTaobao`, { data })
}
/**
 * @description: 根据权限查询有效的行政区及其下有效商圈及其下有效小区
 * @param {*} id
 * @return {*}
 */
export const queryValidData = async (): Promise<IResponse> => {
  return http.get(`/houseSecondInfos/queryValidData`)
}

/**
 * @description: 设置新装房
 * @param {*} id
 * @return {*}
 */
export const turnOnNewDecoration = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/turnOnNewDecoration/${id}`)
}
/**
 * @description: 取消新装房
 * @param {*} id
 * @return {*}
 */
export const cancelNewDecoration = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/cancelNewDecoration/${id}`)
}

/**
 * @description: 转为公盘
 * @param {*} id
 * @return {*}
 */
export const convertToCompanyOffer = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/convertToCompanyOffer/${id}`)
}
/**
 * @description: 转为私盘
 * @param {*} id
 * @return {*}
 */
export const convertToPrivate = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/convertToPrivate/${id}`)
}

/**
 * @description: 通知撤单
 * @param {*} id
 * @return {*}
 */
export const noticeOfCancellation = async (data): Promise<IResponse> => {
  return http.put(`/houseSecondOperation/noticeOfCancellation`, { data })
}
/**
 * @description: 取消通知撤单
 * @param {*} id
 * @return {*}
 */
export const cancelCancellation = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondOperation/cancelCancellation/${id}`)
}

/**
 * @description: 举报
 * @param {*} id
 * @return {*}
 */
export const report = async (id, reportType, params): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/report/${id}/${reportType}`, { params })
}

/**
 * @description: 翻盘
 * @param {*} id
 * @return {*}
 */
export const turnOver = async (id, reason): Promise<IResponse> => {
  return http.put(`/houseSecondOperation/turnOver/${id}/${reason}`)
}

/**
 * @description: 我的收藏夹查询
 * @param {*} id
 * @return {*}
 */
export const houseSecondFavorites = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondFavorites/${id}`)
}

/**
 * @description: 写跟进
 * @param {*} id
 * @return {*}
 */
export const saveFollow = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondFollows/write`, { data })
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
export const deleteHouse = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/deleteHouse/${id}`)
}

/**
 * @description: 置顶
 * @param {*} id
 * @return {*}
 */
export const onTop = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/onTop/${id}`)
}
/**
 * @description: 取消置顶
 * @param {*} id
 * @return {*}
 */
export const cancelTop = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/cancelTop/${id}`)
}

/**
 * @description: 申请审核
 * @param {*} id
 * @return {*}
 */
export const applyCheck = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/applyCheck/${id}`)
}

/**
 * @description: 变更状态
 * @param {*} id
 * @return {*}
 */
export const changeStatus = async (id, changeType): Promise<IResponse> => {
  return http.put(`/houseSecondOperation/changeStatus/${id}/${changeType}`)
}

/**
 * @description: 房源收藏
 * @param {*} id
 * @return {*}
 */
export const houseFavorite = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondOperation/houseFavorite`, { data })
}

/**
 * @description: 计算器
 * @param {*} data
 * @return {*}
 */
export const queryCalculator = async (data): Promise<IResponse> => {
  return http.post(`/lendersToolBox/queryCalculator`, { data })
}
