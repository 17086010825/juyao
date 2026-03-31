/*
 * @Description: 二手房源列表
 * @Date: 2023-01-28 13:23:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-28 11:10:40
 * @FilePath: \juyao-platform\src\api\house\second\list.ts
 */
import { http } from '@/utils/http'

// 二手房源-房源列表-全部tab
export const secondHouseTabAll = (data: object) => {
  return http.post('/houseSecondInfos/pageAllData', { data })
}

// 二手房源-房源列表-有效房源tab
export const secondHouseTabEnable = (data: object) => {
  return http.post('/houseSecondInfos/pageValidData', { data })
}

// 二手房源-可转移房源列表
export const secondHouseTransferList = (data: object) => {
  return http.post(`/houseSecondInfos/pageTransferData`, { data })
}

// 二手房源-房源列表-淘宝池tab
export const secondHouseTabTao = (data: object) => {
  return http.post('/houseSecondInfos/pageTaobaoData', { data })
}

// 二手房源-房源列表-无效池tab
export const secondHouseTabInvalid = (data: object) => {
  return http.post('/houseSecondInfos/pageInvalidData', { data })
}

// 二手房源-可转移房源列表-转移保存
export const saveTransferPeople = (data: object) => {
  return http.post(`/houseSecondInfos/transferSecond`, { data })
}

// 二手房源-根据房屋用途获取房屋类型枚举
export const getHouseTypesByPurpose = (params: object) => {
  return http.get(`/houseSecondInfos/querySecondEnums`, { params })
}

// 二手房源-新增房源前校验
export const addSecondHouseBeforeValidate = () => {
  return http.post(`/houseSecondInfos/addFrontVerify`)
}

// 二手房源-新增房源-电话号判重
export const validateTelRepeat = (params: object) => {
  return http.get(`/houseSecondInfos/phoneRepetition`, { params })
}

// 二手房源-新增房源-手动选择小区商圈校验
export const validateAreaRangeByManual = (params: object) => {
  return http.get(`/houseSecondInfos/areaVerifyByManual`, { params })
}

// 二手房源-新增房源-选择楼盘字典小区校验是否在对应商圈内
export const validateVillageInAreaRangeByBuilding = (params: object) => {
  return http.get(`/houseSecondInfos/areaVerifyByDictionary`, { params })
}

// 二手房源-新增房源-根据户室code获取小区信息
export const getVillageInfoByHouseCode = (params: object) => {
  console.log('params::::', params)
  return http.get(`/houseSecondInfos/queryVillageByHouseCode`, { params })
}

// 二手房源-新增房源-校验校验房源及电话号是否有重复
export const validateVillageRepeat = (data: object) => {
  return http.post(`/houseSecondInfos/heavyEdgeVerify`, { data })
}

// 二手房源-新增房源获取房源标题模板
export const getSecondHouseTitleTemplate = (data: object) => {
  return http.post(`/houseSecondInfos/queryTemplate`, { data })
}

// 二手房源-新增公寓
export const addSecondApartment = (data: object) => {
  return http.post(`/houseSecondInfos/addApartmentSecond`, { data })
}

// 二手房源-新增住宅
export const addSecondDwelling = (data: object) => {
  return http.post(`/houseSecondInfos/addResidenceSecond`, { data })
}

// 二手房源-新增别墅
export const addSecondVilla = (data: object) => {
  return http.post(`/houseSecondInfos/addVillaSecond`, { data })
}

// 二手房源-新增商铺
export const addSecondShop = (data: object) => {
  return http.post(`/houseSecondInfos/addShopsSecond`, { data })
}

// 二手房源-新增写字楼
export const addSecondOffice = (data: object) => {
  return http.post(`/houseSecondInfos/addOfficeSecond`, { data })
}

// 二手房源-新增车位
export const addSecondCarPort = (data: object) => {
  return http.post(`/houseSecondInfos/addParkingSecond`, { data })
}

// 二手房源-获取新增表单配置
export const getAddFormConfig = (params: object) => {
  return http.get(`/houseSecondInfos/queryPurposeExplain`, { params })
}

// 二手房源-获取房源详情
export const getSecondHouseDetail = (houseId: string) => {
  return http.get(`/houseSecondInfos/queryEditFront/${houseId}`)
}

// 二手房源-更新公寓
export const updateSecondApartment = (data: object) => {
  return http.post(`/houseSecondInfos/editApartmentSecond`, { data })
}

// 二手房源-更新车位
export const updateSecondCarPort = (data: object) => {
  return http.post(`/houseSecondInfos/editParkingSecond`, { data })
}

// 二手房源-更新住宅
export const updateSecondDwelling = (data: object) => {
  return http.post(`/houseSecondInfos/editResidenceSecond`, { data })
}

// 二手房源-更新别墅
export const updateSecondVilla = (data: object) => {
  return http.post(`/houseSecondInfos/editVillaSecond`, { data })
}

// 二手房源-更新商铺
export const updateSecondShop = (data: object) => {
  return http.post(`/houseSecondInfos/editShopsSecond`, { data })
}

// 二手房源-更新写字楼
export const updateSecondOffice = (data: object) => {
  return http.post(`/houseSecondInfos/editOfficeSecond`, { data })
}

// 二手房源-开盘前校验是否可以开盘
export const validateOpenHouseBySecond = (houseId: string) => {
  return http.get(`/houseSecondOperation/openingFrontVerify/${houseId}`)
}

// 二手房源-开盘修改-住宅
export const updateSecondOpenDwelling = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningResidence`, { data })
}

// 二手房源-开盘修改-别墅
export const updateSecondOpenVilla = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningVilla`, { data })
}

// 二手房源-开盘修改-公寓
export const updateSecondOpenApartment = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningApartment`, { data })
}

// 二手房源-开盘修改-商铺
export const updateSecondOpenShop = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningShops`, { data })
}

// 二手房源-开盘修改-写字楼
export const updateSecondOpenOffice = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningOffice`, { data })
}

// 二手房源-开盘修改-车位
export const updateSecondOpenCarPort = (data: object) => {
  return http.post(`/houseSecondOperation/editOpeningParking`, { data })
}

// 二手房源-转移房源前密码验证
export const validatePassword = (data: object) => {
  return http.post(`/AAAA`, { data })
}

// 二手房源-直接开盘
export const directOpenApplication = (houseId) => {
  return http.get(`/houseSecondOperation/directOpening/${houseId}`)
}
