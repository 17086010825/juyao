/*
 * @Author: bowen
 * @Date: 2022-09-28 13:47:16
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 13:47:17
 * @Description: file content
 */
// ==================== 科目 ==================== //

import { request } from './export'

// 添加
export const saveAddBank = (obj) => {
  return request({
    url: `/kBdAccount/save`,
    method: 'post',
    data: obj,
  })
}
// 查询和列表
export const getBankList = (params) => {
  return request({
    url: `/kBdAccount/listpage`,
    method: 'get',
    params,
  })
}

//   修改
export const editBankList = (data) => {
  return request({
    url: `/kBdAccount/update`,
    method: 'put',
    data,
  })
}

//   删除
export const deleteBankList = (id) => {
  return request({
    url: `/kBdAccount/delete/${id}`,
    method: 'delete',
  })
}

// ==================== 银行类别 ==================== //
// 添加
export const addBnakList = (obj) => {
  return request({
    url: `/kBdBank/save`,
    method: 'post',
    data: obj,
  })
}
//   // 查询和列表
export const bankListGet = (params) => {
  return request({
    url: `/kBdBank/listpage`,
    method: 'get',
    params,
  })
}

//   修改
export const updateBankList = (data) => {
  return request({
    url: `/kBdBank/update`,
    method: 'put',
    data,
  })
}

//   删除
export const bankDelete = (id) => {
  return request({
    url: `/kBdBank/delete/${id}`,
    method: 'delete',
  })
}

// ==================== 银行信息 ==================== //
//   查询所有银行
export const fontAllBank = () => {
  return request({
    url: `/bankManage/queryListAll`,
    method: 'get',
  })
}

// 新增银行
export const addBankData = (obj) => {
  return request({
    url: `/bankDept/save`,
    method: 'post',
    data: obj,
  })
}
// 获取列表
export const bankListDataGet = (obj) => {
  return request({
    url: `/bankDept/list`,
    method: 'post',
    data: obj,
  })
}
// 删除
export const bankCardDelete = (id) => {
  return request({
    url: `/bankDept/delete/${id}`,
    method: 'delete',
  })
}

// 修改-读取
export const bankDeptModification = (id) => {
  return request({
    url: `/bankDept/modification/${id}`,
    method: 'get',
  })
}

// 修改-保存
export const bankDeptUpdate = (obj) => {
  return request({
    url: `/bankDept/update`,
    method: 'put',
    data: obj,
  })
}

// ==================== 封盘单据 ===================
//  =========== 收款单 ============
// 列表
export const sealList = (obj) => {
  return request({
    url: `/sealCollections/page`,
    method: 'post',
    data: obj,
  })
}

// 修改
export const saveList = (obj) => {
  return request({
    url: `/sealCollections/${obj.id}`,
    method: 'put',
    data: obj,
  })
}

// 审核
export const auditDate = (params) => {
  return request({
    url: `/sealCollections/check/${params.id}`,
    method: 'put',
    params,
  })
}
// 反审核
export const unAuditDate = (params) => {
  return request({
    url: `/sealCollections/unCheck/${[params.id]}`,
    method: 'put',
    params,
  })
}

// 作废
export const invalidAuditDate = (params) => {
  return request({
    url: `/sealCollections/toVoid/${params.id}`,
    method: 'put',
    params,
  })
}

// 删除
export const deleteDate = (id) => {
  return request({
    url: `/sealCollection/delete/${id}`,
    method: 'delete',
  })
}

// 获取支付类型
export const getEnumeration = (names) => {
  return request({
    url: `/dicData/enum/multiple/${names}`,
    method: 'get',
  })
}

// 选择小区
export function selectCommunity(villageName) {
  return request({
    url: `/optimizeVillage/queryVillageName/${villageName}`,
    method: 'get',
  })
}

//  =========== 返还单 ============

export const unSealList = (obj) => {
  return request({
    url: `/sealCollectionReturns/page`,
    method: 'post',
    data: obj,
  })
}

// 根据id获取修改
export const unGetIdUpdeta = (params) => {
  return request({
    url: `/sealCollectionReturns/${params.id}`,
    method: 'get',
  })
}
// 返还修改
export const unSaveList = (obj) => {
  return request({
    url: `/sealCollectionReturns/${obj.id}`,
    method: 'put',
    data: obj,
  })
}

// 返还审核
export const singleAuditDate = (params) => {
  return request({
    url: `/sealCollectionReturns/check/${params.id}`,
    method: 'put',
  })
}
// 返还反审核
export const unSingleAuditDate = (params) => {
  return request({
    url: `/sealCollectionReturns/unCheck/${params.id}`,
    method: 'put',
  })
}

// 返还作废
export const unInvalidAuditDate = (params) => {
  return request({
    url: `/sealCollectionReturns/toVoid/${params.id}`,
    method: 'put',
  })
}

// 返还删除
export const unDeleteDate = (id) => {
  return request({
    url: `/sealCollectionReturn/delete/${id}`,
    method: 'delete',
  })
}

// 根据房源编号查询收款单
export const sealCollectionByHouseCode = (data) => {
  return request({
    url: `/sealCollectionReturns/listByHouseCode/${data.houseCode}`,
    method: 'post',
    data,
  })
}

// 新增封盘返还单
export const saveSealReturn = (data) => {
  return request({
    url: `/sealCollectionReturns`,
    method: 'post',
    data,
  })
}
