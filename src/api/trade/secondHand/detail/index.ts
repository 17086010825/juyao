/*
 * @Author: bowen
 * @Date: 2023-03-15 08:20:18
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 16:50:04
 * @Description: 二手交易详情
 */
import { http } from '@/utils/http'

export const baseInfo = (data): Promise<any> => {
  return http.get(`/dealSeconds/${data.id}`)
}

/**
 * @description: 设置付款方式
 * @param {*} data
 * @return {*}
 */
export const setPayMethod = (data): Promise<any> => {
  return http.put(`/dealSeconds/updatePayMethod`, { data })
}

/**
 * @description: 设置备注
 * @param {*} data
 * @return {*}
 */
export const setRemarks = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateRemarks`, { data })
}

/**
 * @description: 设置金额
 * @param {*} data
 * @return {*}
 */
export const setAmount = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateDealAmount`, { data })
}

/**
 * @description: 设置甲方经纪人
 * @param {*} data
 * @return {*}
 */
export const setPartyA = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateHouseUser`, { data })
}

/**
 * @description: 设置乙方经纪人
 * @param {*} data
 * @return {*}
 */
export const setPartyB = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateGuestUser`, { data })
}

/**
 * @description: 查看甲方手机号
 * @param {*} data
 * @return {*}
 */
export const previewAPhoneNumber = (data): Promise<any> => {
  return http.get(`/dealSeconds/getRealOwnerPhoneList/${data.id}`)
}

/**
 * @description: 查看甲方身份证
 * @param {*} data
 * @return {*}
 */
export const previewAIdCardNumber = (data): Promise<any> => {
  return http.get(`/dealSeconds/getRealOwnerIdCard/${data.id}`)
}

/**
 * @description: 新增甲方电话号
 * @param {*} data
 * @return {*}
 */
export const addAPhoneNumber = (data): Promise<any> => {
  return http.post(`/dealSeconds/addOwnerTel`, { data })
}

/**
 * @description: 新增甲方代理人电话号
 * @param {*} data
 * @return {*}
 */
export const addAAgentPhoneNumber = (data): Promise<any> => {
  return http.post(`/dealSeconds/addOwnerAgent`, { data })
}

/**
 * @description: 查看乙方手机号
 * @param {*} data
 * @return {*}
 */
export const previewBPhoneNumber = (data): Promise<any> => {
  return http.get(`/dealSeconds/getRealGuestPhoneList/${data.id}`)
}

/**
 * @description: 查看乙方身份证
 * @param {*} data
 * @return {*}
 */
export const previewBIdCardNumber = (data): Promise<any> => {
  return http.get(`/dealSeconds/getRealGuestIdCard/${data.id}`)
}

/**
 * @description: 新增乙方电话号
 * @param {*} data
 * @return {*}
 */
export const addBPhoneNumber = (data): Promise<any> => {
  return http.post(`/dealSeconds/addGuestTel`, { data })
}

/**
 * @description: 新增乙方代理人电话号
 * @param {*} data
 * @return {*}
 */
export const addBAgentPhoneNumber = (data): Promise<any> => {
  return http.post(`/dealSeconds/addGuestAgentTel`, { data })
}

/**
 * @description: 更换房源
 * @param {*} data
 * @return {*}
 */
export const setHouse = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateHouse`, { data })
}

/**
 * @description: 更换客源
 * @param {*} data
 * @return {*}
 */
export const setCustomer = (data): Promise<any> => {
  return http.put(`/dealSeconds/updateGuest`, { data })
}

/**
 * @description: 结案
 * @param {*} data
 * @return {*}
 */
export const caseClosed = (data): Promise<any> => {
  return http.put(`/dealSeconds/closeTheCase/${data.id}/${data.version}`)
}

/**
 * @description: 关闭交易
 * @param {*} data
 * @return {*}
 */
export const closeTrade = (data): Promise<any> => {
  return http.put(`/dealSeconds/close/${data.id}/${data.version}`)
}

/**
 * @description:查询办件情况上方信息
 * @param {*} data
 * @return {*}
 */
export const searchProgressTopInfo = (): Promise<any> => {
  return http.post(`/dealConfigHandlerConditions/contentList`)
}

/**
 * @description:根据上方信息查询下方信息
 * @param {*} data
 * @return {*}
 */
export const searchProgressMainInfo = (data): Promise<any> => {
  return http.post(
    `/dealConfigHandlerConditions/getDealConfigHandlerConditionDetail`,
    { data },
  )
}

/**
 * @description: 保存办件进度
 * @param {*} data
 * @return {*}
 */
export const saveProgressInfo = (data): Promise<any> => {
  return http.post(`/dealSeconds/setHandleCondition`, {
    data,
  })
}

/**
 * @description:买卖双方备件清单-查看
 * @param {*} data
 * @return {*}
 */
export const previewSparePartsList = (data): Promise<any> => {
  return http.get(`/dealSecondSpareParts/list/${data.dealId}`)
}

/**
 * @description:买卖双方备件清单-保存
 * @param {*} data
 * @return {*}
 */
export const saveSparePartsList = (data): Promise<any> => {
  return http.post(`/dealSecondSpareParts`, { data })
}

/**
 * @description: 上传交接单
 * @param {*} data
 * @return {*}
 */
export const uploadHandoverSlip = (data): Promise<any> => {
  return http.post(`/deal/files/second/handover`, { data })
}
/**
 * @description:撤回交接单
 * @param {*} data
 * @return {*}
 */
export const withDrawnHandoverSlip = async (data): Promise<IResponse> => {
  return http.get(`/deal/files/second/handover/recall/${data.id}`)
}

/**
 * @description: 单据上传证明材料
 * @param {*} data
 * @return {*}
 */
export const documentaryProofOfUpload = (data): Promise<any> => {
  return http.put(`/vouchers/uploadFiles/${data.id}`, { data: data.imgs })
}
