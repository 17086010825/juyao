/*
 * @Description: 租赁详情按钮权限
 * @Date: 2023-01-31 16:37:51
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-19 10:28:17
 * @FilePath: \juyao-business\src\api\house\rent\operate.ts
 */
import { http } from '@/utils/http'

/**
 * @description: 淘宝前验证
 * @param {*} id
 * @return {*}
 */
export const taobaoFrontVerify = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/taobaoFrontVerify/${id}`)
}
/**
 * @description: 直接淘宝
 * @param {*} id
 * @return {*}
 */
export const directTaobao = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/directTaobao/${id}`)
}
/**
 * @description: 修改后淘宝
 * @param {*} id
 * @return {*}
 */
export const editTaobao = async (data): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/editTaobao`, { data })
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
  return http.get(`/houseLeaseOperation/turnOnNewDecoration/${id}`)
}
/**
 * @description: 取消新装房
 * @param {*} id
 * @return {*}
 */
export const cancelNewDecoration = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/cancelNewDecoration/${id}`)
}

/**
 * @description: 转为公盘
 * @param {*} id
 * @return {*}
 */
export const convertToCompanyOffer = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/convertToCompanyOffer/${id}`)
}
/**
 * @description: 转为私盘
 * @param {*} id
 * @return {*}
 */
export const convertToPrivate = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/convertToPrivate/${id}`)
}

/**
 * @description: 通知撤单
 * @param {*} id
 * @return {*}
 */
export const noticeOfCancellation = async (data): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/noticeOfCancellation`, { data })
}
/**
 * @description: 取消通知撤单
 * @param {*} id
 * @return {*}
 */
export const cancelCancellation = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/cancelCancellation/${id}`)
}

/**
 * @description: 举报
 * @param {*} id
 * @return {*}
 */
export const report = async (id, reportType, params): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/report/${id}/${reportType}`, { params })
}

/**
 * @description: 翻盘
 * @param {*} id
 * @return {*}
 */
export const turnOver = async (id, reason): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/turnOver/${id}/${reason}`)
}



/**
 * @description: 写跟进
 * @param {*} id
 * @return {*}
 */
export const saveFollow = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseFollows/write`, { data })
}

/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
export const deleteHouse = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/deleteHouse/${id}`)
}

/**
 * @description: 置顶
 * @param {*} id
 * @return {*}
 */
export const onTop = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/onTop/${id}`)
}
/**
 * @description: 取消置顶
 * @param {*} id
 * @return {*}
 */
export const cancelTop = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/cancelTop/${id}`)
}

/**
 * @description: 申请审核
 * @param {*} id
 * @return {*}
 */
export const applyCheck = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOperation/applyCheck/${id}`)
}

/**
 * @description: 变更状态
 * @param {*} id
 * @return {*}
 */
export const changeStatus = async (id, changeType): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/changeStatus/${id}/${changeType}`)
}

/**
 * @description: 房源收藏(收藏/取消)
 * @param {*} id
 * @return {*}
 */
export const houseFavorite = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseOperation/favorite/${id}`)
}

/**
 * @description: 计算器
 * @param {*} data
 * @return {*}
 */
export const queryCalculator = async (data): Promise<IResponse> => {
  return http.post(`/lendersToolBox/queryCalculator`, { data })
}

/**
 * @description: 获取提醒列表
 * @param {*} data
 * @return {*}
 */
export const remindList = async (leaseId): Promise<IResponse> => {
  return http.get(`/houseLeaseReminds/list/${leaseId}`)
}

/**
 * @description: 设置提醒
 * @param {*} data
 * @return {*}
 */
export const setRemind = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseReminds/setRemind`, { data })
}

/**
 * @description: 删除提醒
 * @param {*} data
 * @return {*}
 */
export const delRemind = async (id): Promise<IResponse> => {
  return http.delete(`/houseLeaseReminds/delRemind/${id}`)
}

/**
 * @description: 修改提醒
 * @param {*} data
 * @return {*}
 */
export const upRemind = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseReminds/upRemind/${id}`, { data })
}
