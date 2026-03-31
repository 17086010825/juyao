/*
 * @Description: 公共接口
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-14 13:28:48
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-21 10:23:11
 */
import axios from 'axios'
import { http } from '../utils/http'

/**
 * 公共接口：获取行政区-商圈-小区树
 * @return {*}
 */
export const commonAreaTree = () => {
  return http.get(`/remoteDictionary/queryValidData`)
}

/**
 * 公共接口：获取行政区-商圈-小区树(有数权限的树)
 * @return {*}
 */
export const commonAreaAuthTree = () => {
  return http.get(`/houseSecondInfos/queryValidData`)
}

/**
 * 公共接口: 部门列表
 * @export
 * @param {object} params
 * @return {*}
 */
export function commonDeptList(params: object) {
  return http.get(`/commons/departments`, { params })
}

/**
 * 公共接口： 部门树列表
 * @return {*}
 */
export const commonDeptTree = () => {
  return http.get(`/commons/departments/tree`)
}

/**
 * 公共接口: PC-菜单权限树
 * @export
 * @return {*}
 */
export const commonMenuTree = () => {
  return http.get(`/commons/menus/trees`)
}

/**
 * 公共接口: App-菜单权限树
 * @export
 * @return {*}
 */
export const commonAppMenuTree = () => {
  return http.get(`/commons/app/menus/trees`)
}

/**
 * 公共接口: 获取省市县数据
 * @param {number} id (id:0查询省数据)
 * @return {*}
 */
export const getRegionListById = (id: string) => {
  return http.get(`/adminAreas/child/${id}`)
}

/**
 * 公共接口: 查询用户列表
 * @return {*}
 */
export const commonUserList = () => {
  return http.get(`/commons/users`)
}

/**
 * 公共接口: 查询部门下的人员树
 * @return {*}
 */
export const commonDeptAndUserTree = () => {
  return http.get(`/commons/users/deptAndUser`)
}

/**
 * 公共接口: 查询所有枚举项(枚举+字典)
 * @return {*}
 */
export const commonEnum = () => {
  return http.get(`/commons/enums`)
}

/**
 * 公共接口: 职务类型枚举
 * @return {*}
 */
export const commonJobEnums = () => {
  return http.get(`/adminJobs`)
}

/**
 * 公共接口: 角色枚举
 * @return {*}
 */
export const commonRoleEnums = () => {
  return http.get(`/adminRoles`)
}

/**
 * 公共接口: 数据权限枚举
 * @return {*}
 */
export const commonPermEnums = () => {
  return http.get(`/adminDataPerms`)
}

/**
 * 公共接口: 银行开户行
 * @return {*}
 */
export const commonBankEnums = () => {
  return http.get(`/bankManages/listData`)
}

/**
 * 公共接口: 银行开户支行
 * @return {*}
 */
export const commonBankBranchEnums = (bankId: string) => {
  return http.get(`/bankBranchManages/listData/${bankId}`)
}

/**
 * 公共接口: 银行卡信息
 * @return {*}
 */
export const commonBankInfoEnums = () => {
  return http.get(`/bankDepts/list `)
}

export const commonDepartmentTreeAll = () => {
  return http.get(`commons/departments/tree`)
}

/**
 * 处理图片压缩&保存到本地服务器
 * @param {*} fileType
 * @param {*} urlPaths
 * @return {*}
 */
export const commonUploadImage = (fileType, urlPaths) => {
  const data = {
    fileType,
    urlPaths,
  }
  return http.post(`/commons/files/uploadImage`, { data })
}

/**
 * 公共接口: 获取oss实际存储地址
 * @param {*} fileType
 * @return {*}
 */
export const commonOssUploadAddress = (fileType) => {
  return http.get(`/commons/files/path/${fileType}`)
}

/**
 * 公共接口: 短视频上传
 * @param {*} fileType
 * @return {*}
 */
export const uploadShortVideo = (data) => {
  const config = { headers: { 'Content-Type': 'multipart/form-data' } }
  return http.post(`/commons/files/uploadShortVideo`, { data, timeout: 1000 * 60 * 60 * 2 }, config)
}

/**
 * 公共接口: 大视频秒传判断，断点判断
 * @param {*} fileType
 * @return {*}
 */
export const checkFileMd5 = (data: object) => {
  const config = { headers: { 'Content-Type': 'multipart/form-data' } }
  return http.post(`commons/files/checkFileMd5`, { data, timeout: 1000 * 60 * 60 * 2 }, config)
}
/**
 * 公共接口: 分段上传
 * @param {*} fileType
 * @return {*}
 */
export const videoUpload = (data: object) => {
  const config = { headers: { 'Content-Type': 'multipart/form-data' } }
  return http.post(`commons/files/videoUpload`, { data, timeout: 1000 * 60 * 60 * 5 }, config)
}

/**
 * 公共接口: 客源新增需求特殊枚举
 * @param {*} fileType
 * @return {*}
 */
export const commonCustomerEnum = () => {
  return http.get(`/guestInfoDetails/houseEnum`)
}

/**
 * 公共接口: 无效池级别
 * @return {*}
 */
export const commonInvalidTree = () => {
  return http.get(`/invalidPond/pondTree`)
}

/**
 * 公共接口: 淘宝池级别
 * @return {*}
 */
export const commonTaobaoTree = () => {
  return http.get(`/taobaoPond/pondTree`)
}

/**
 * 公共接口: 查询所有有效的行政区及其下有效商圈
 * @param {*}
 * @return {*}
 */
export const getRegionList = () => {
  return http.get(`/remoteDictionary/queryValidRegion`)
}

/**
 * 公共接口: 根据房源id获取座栋号和单元号
 * @param {string} houseId
 * @return {*}
 */
export const commonTungAndUnitByHouseId = (houseId: string) => {
  return http.get(`/guestHouseTaskSubscriptions/queryTungAndUnit/${houseId}`)
}

/**
 * 公共接口: 根据小区code获取座栋号和单元号
 * @param {string} code
 * @return {*}
 */
export const commonTungAndUnitByVillageCode = (villageCode: string) => {
  return http.get(`/houseSecondInfos/queryTungAndUnit`, { params: { villageCode } })
}

/**
 * 公共接口: 根据单元code获取户室列表
 * @param {string} code
 * @return {*}
 */
export const commonRoomList = (code: string) => {
  return http.get(`/houseSecondInfos/queryHouseAndHousing`, { params: { codeUnit: code } })
}

/**
 * 公共接口: 根据表单code获取对应表单必填项
 * @param {string} formCode 表单code
 * @return {*}
 */
export const commonFormRequired = (formCode: string) => {
  return http.get(`/adminFormConfigs/list/${formCode}`)
}

// 财务-下拉审核枚举
export const financeCheckStatusEnum = () => {
  return http.get(`/commons/checkStatusEnum/pendingApproved`)
}
