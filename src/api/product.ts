// import * as R from 'ramda'
import { http } from '../utils/http'
const request = function (data: any) {
  return http.request(data.method, data.url, data)
}
// ==================== 仓库管理 ==================== //
// 列表
export function storeList(obj) {
  return request({
    url: '/inventoryStorehouses/listData',
    method: 'post',
    data: obj,
  })
}
// 新增
export function saveList(obj) {
  obj.version = 0
  return request({
    url: '/inventoryStorehouses',
    method: 'post',
    data: obj,
  })
}
// 请求字典类型
export function storeHouse(dicCode) {
  return request({
    url: `/dicData/one/${dicCode}`,
    method: 'get',
  })
}
// 根据id删除
export function deleteHouse(id, version) {
  return request({
    url: `/inventoryStorehouses/${id}/${version}`,
    method: 'delete',
  })
}
// 根据id查询信息
export function fontHouse({ id }) {
  return request({
    url: `/inventoryStorehouses/${id}`,
    method: 'get',
  })
}
// 修改信息
export function putHouse(data) {
  return request({
    url: `/inventoryStorehouses/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// ==================== 供销商 ==================== //
// 列表
export function supplierList(obj) {
  return request({
    url: '/inventorySuppliers/page',
    method: 'post',
    data: obj,
  })
}

// 新增
export function saveSupplierList(obj) {
  return request({
    url: '/inventorySuppliers',
    method: 'post',
    data: { ...obj, version: 0 },
  })
}

// 根据id查询信息
export function fontSupplier({ id }) {
  return request({
    url: `/inventorySuppliers/${id}`,
    method: 'get',
  })
}
// 根据id删除
export function deleteSupplier(id, version) {
  return request({
    url: `/inventorySuppliers/${id}/${version}`,
    method: 'delete',
  })
}
// 修改信息
export function putSupplier(data) {
  return request({
    url: `/inventorySuppliers/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// ==================== 物料 ==================== //
// 获取物料组下拉 &  获取上一组
export function getMaterialSelect() {
  return request({
    url: '/inventoryGoodss/queryGoodsGroup',
    method: 'get',
  })
}

export function getMateralList(data) {
  return request({
    url: '/inventoryGoodss/listGoods',
    method: 'post',
    data,
  })
}

// 新增数据
export function newMateralList(obj) {
  return request({
    url: '/inventoryGoodss',
    method: 'post',
    data: obj,
  })
}

// 获取计量单位
export function getMeasuringUnit(dicCodes) {
  return request({
    url: `/dicData/multiple/${dicCodes}`,
    method: 'get',
  })
}
// 修改
export function putMateral(data) {
  return request({
    url: `/inventoryGoodss/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}
// 删除
export function deleteMateral(id, version) {
  return request({
    url: `/inventoryGoodss/${id}/${version}`,
    method: 'delete',
  })
}
// todo 查询
export function fontMateral(params) {
  return request({
    url: `/inventoryGoodss/${params.id}`,
    method: 'get',
  })
}

// 根据物料编码查询物料信息
export function mateialFontM(params) {
  return request({
    url: `/inventoryGoods/queryByCode`,
    method: 'get',
    params,
  })
}

// 获取大类枚举
export function getGoodsEnum(params) {
  return request({
    url: `/inventoryGoods/getGoodsEnum`,
    method: 'get',
    params,
  })
}

// 大类和物料编码对应关系
// export function addCode(params) {
//   return request({
//     url: `/inventoryGoods/addCode`,
//     method: 'get',
//     params
//   })
// }

// ==================== 入库单序时薄 ==================== //
// 列表请求
export function getGrnList(obj) {
  return request({
    url: `/inventoryIn/listInDetail`,
    method: 'post',
    data: obj,
  })
}

// 生成供应商code
export const generateSupplierCode = () => {
  return request({
    url: '/inventorySuppliers/addCode',
    method: 'get',
  })
}

// 新增仓库，获取系统自动生成的仓库编码
export function queryStoreCode() {
  return request({
    url: `/inventoryStorehouses/getCode`,
    method: 'get',
  })
}
export function initConfig() {
  return request({
    url: `/inventoryConfigs/initConfig`,
    method: 'post',
  })
}
export function initImmediate() {
  return request({
    url: `/inventoryConfigs/initImmediate`,
    method: 'post',
  })
}
