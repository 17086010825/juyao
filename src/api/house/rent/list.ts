/*
 * @Description: 租赁房源列表接口
 * @Date: 2023-03-07 13:22:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-14 09:36:34
 * @FilePath: \juyao-business\src\api\house\rent\list.ts
 */
import { http } from '@/utils/http'

/**
 * @description: 租赁房源-全部房源列表
 * @param {*} data
 * @return {*}
 */
export const pageAllData = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseInfos/pageAllData`, { data })
}

/**
 * @description: 租赁房源-有效房源列表
 * @param {*} data
 * @return {*}
 */
export const pageValidData = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseInfos/pageValidData`, { data })
}

/**
 * @description: 租赁房源-无效房源列表
 * @param {*} data
 * @return {*}
 */
export const pageInvalidData = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseInfos/pageInvalidData`, { data })
}

/**
 * @description: 租赁房源-淘宝房源列表
 * @param {*} data
 * @return {*}
 */
export const pageTaobaoData = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseInfos/pageTaobaoData`, { data })
}

// 租赁房源-新增房源前校验
export const addRentHouseBeforeValidate = () => {
  return http.post(`/houseLeaseInfos/addFrontVerify`)
}

// 租赁房源-获取新增表单配置
export const getAddFormConfig = (params: object) => {
  return http.get(`/houseLeaseInfos/queryPurposeExplain`, { params })
}

// 租赁房源-新增房源-电话号判重
export const validateTelRepeat = (params: object) => {
  return http.get(`/houseLeaseInfos/phoneRepetition`, { params })
}

// 租赁房源-新增房源-校验校验房源及电话号是否有重复
export const validateVillageRepeat = (data: object) => {
  return http.post(`/houseLeaseInfos/heavyEdgeVerify`, { data })
}

// 租赁房源-新增房源-选择楼盘字典小区校验是否在对应商圈内
export const validateVillageInAreaRangeByBuilding = (params: object) => {
  return http.get(`/houseLeaseInfos/areaVerifyByDictionary`, { params })
}

// 租赁房源-新增房源-手动选择小区商圈校验
export const validateAreaRangeByManual = (params: object) => {
  return http.get(`/houseLeaseInfos/areaVerifyByManual`, { params })
}

// 租赁房源-开盘前校验是否可以开盘
export const validateOpenHouseByRent = (id: string) => {
  return http.get(`/houseLeaseOperation/openingFrontVerify/${id}`)
}

/**
 * @description: 租赁房屋特点、房屋配套、房屋类型枚举内容
 * @param {*} data
 * @return {*}
 */
export const queryRentEnums = async (params): Promise<IResponse> => {
  return http.get(`/houseLeaseInfos/querySecondEnums`, { params })
}

// 租赁房源-新增房源-根据户室code获取小区信息
export const getVillageInfoByHouseCode = (params: object) => {
  return http.get(`/houseLeaseInfos/queryVillageByHouseCode`, { params })
}

// 租赁房源-根据房屋用途获取房屋类型枚举
export const getHouseTypesByPurpose = (params: object) => {
  return http.get(`/houseSecondInfos/querySecondEnums`, { params })
}

// 租赁房源-获取房源详情
export const getRentHouseDetail = (houseId: string) => {
  return http.get(`/houseLeaseInfos/queryEditFront/${houseId}`)
}

// 租赁房源-新增住宅
export const addSecondDwelling = (data: object) => {
  return http.post(`/houseLeaseInfos/addResidenceSecond`, { data })
}

// 租赁房源-更新住宅
export const updateRentDwelling = (data: object) => {
  return http.post(`/houseLeaseInfos/editResidenceSecond`, { data })
}

// 租赁房源-开盘修改-住宅
export const updateRentOpenDwelling = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningResidence`, { data })
}

// 租赁房源-新增公寓
export const addRentApartment = (data: object) => {
  return http.post(`/houseLeaseInfos/addApartmentSecond`, { data })
}

// 租赁房源-更新公寓
export const updateRentApartment = (data: object) => {
  return http.post(`/houseLeaseInfos/editApartmentSecond`, { data })
}

// 租赁房源-开盘修改-公寓
export const updateRentOpenApartment = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningApartment`, { data })
}

// 租赁房源-新增别墅
export const addRentVilla = (data: object) => {
  return http.post(`/houseLeaseInfos/editVillaSecond`, { data })
}

// 租赁房源-更新别墅
export const updateRentVilla = (data: object) => {
  return http.post(`/houseLeaseInfos/editVillaSecond`, { data })
}

// 租赁房源-开盘修改-别墅
export const updateRentOpenVilla = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningVilla`, { data })
}

// 租赁房源-新增商铺
export const addRentShop = (data: object) => {
  return http.post(`/houseLeaseInfos/addShopsSecond`, { data })
}

// 租赁房源-更新商铺
export const updateRentShop = (data: object) => {
  return http.post(`/houseLeaseInfos/editShopsSecond`, { data })
}

// 租赁房源-开盘修改-商铺
export const updateRentOpenShop = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningShops`, { data })
}

// 租赁房源-新增写字楼
export const addRentOffice = (data: object) => {
  return http.post(`/houseLeaseInfos/addOfficeSecond`, { data })
}

// 租赁房源-更新写字楼
export const updateRentOffice = (data: object) => {
  return http.post(`/houseLeaseInfos/editOfficeSecond`, { data })
}

// 租赁房源-开盘修改-写字楼
export const updateRentOpenOffice = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningOffice`, { data })
}

// 租赁房源-新增车位
export const addRentCarPort = (data: object) => {
  return http.post(`/houseLeaseInfos/addParkingSecond`, { data })
}

// 租赁房源-更新车位
export const updateRentCarPort = (data: object) => {
  return http.post(`/houseLeaseInfos/editParkingSecond`, { data })
}

// 租赁房源-开盘修改-车位
export const updateRentOpenCarPort = (data: object) => {
  return http.post(`/houseLeaseOperation/editOpeningParking`, { data })
}

// 租赁房源-可转移房源列表
export const rentHouseTransferList = (data: object) => {
  return http.post(`/houseLeaseInfos/pageTransferData`, { data })
}

// 租赁房源-可转移房源列表-转移保存
export const saveTransferPeople = (data: object) => {
  return http.post(`/houseLeaseInfos/transferSecond`, { data })
}
