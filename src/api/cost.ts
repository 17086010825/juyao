/*
 * @Author: bowen
 * @Date: 2022-09-28 10:44:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 19:28:24
 * @Description: file content
 */

import { request } from './export'
import { http } from '../utils/http'

/** 生成费用付款编号 */
export const costVoucher = () => {
  return request({
    url: '/costVouchers/createCode',
    method: 'get',
  })
}

// 获取费用编码
export const costCodeList = (data) => {
  return request({
    url: '/costVoucherConfigs/page',
    method: 'post',
    data,
  })
}

/** 保存 */
export const saveList = (data) => {
  data.detail.forEach((e) => {
    if (e.parDeptId && !e.departmentId) {
      e.departmentId = e.parDeptId
      e.parDeptId = undefined
    }
  })
  return request({
    url: '/costVouchers',
    method: 'post',
    data,
  })
}

// 分页查询付款人
export const pagepayee = (params) => {
  return request({
    url: `/costPayees/list/${params.name}`,
    method: 'get',
  })
}

/** 分页数据不带明细 */
export const costVoucherAudit = (data) => {
  return request({
    url: '/costVouchers/page',
    method: 'post',
    data,
  })
}

// 审核
export const costVoucherId = (costVoucherId, version) => {
  return request({
    url: `/costVouchers/check/${costVoucherId}/${version}`,
    method: 'put',
  })
}

// 导出全部新增
export const costVoucherExport = (obj) => {
  return request({
    url: '/costVoucher/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// 反审核
export const costVoucherIdThe = (costVoucherId, version) => {
  return request({
    url: `/costVouchers/unCheck/${costVoucherId}/${version}`,
    method: 'put',
  })
}

/** 查看 */
export const seeCostDetailId = (id) => {
  return request({
    url: `/costVouchers/${id}`,
    method: 'get',
  })
}

// 获取租赁门店信息
export const getRentStoreInfo = (deptId: string) => {
  return http.get(`/storeAmortizations/depId/${deptId}`)
}

// 项目收款详情
export const costOtherDetailId = (id) => {
  return request({
    url: `/costVoucherOtherPayment/get/${id}`,
    method: 'get',
  })
}

// 项目付款详情
export const costOtherPayDetail = (id) => {
  return request({
    url: `/costVoucherOther/get/${id}`,
    method: 'get',
  })
}

// 删除整单
export const costDeletaId = (id, version) => {
  return request({
    url: `/costVouchers/${id}/${version}`,
    method: 'delete',
  })
}

/** 更新 */
export function updateList(data) {
  data.detail.forEach((e) => {
    if (e.parDeptId && !e.departmentId) {
      e.departmentId = e.parDeptId
      e.parDeptId = undefined
    }
  })
  return request({
    url: `/costVouchers/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 费用付款
export function costPay(params) {
  return request({
    url: `/costVouchers/pay/${params.costVoucherId}/${params.version}`,
    method: 'put',
    data: params,
  })
}

// 移除一条数据
export function deleteCost(id, version) {
  return request({
    url: `/costVouchers/detail/${id}/${version}`,
    method: 'delete',
  })
}

// =========================费用编码======================

// 新增
export function saveListCost(params) {
  return request({
    url: `costVoucherConfigs/`,
    method: 'post',
    data: params,
  })
}

// 删除
export function deleteListCost(id, version) {
  return request({
    url: `/costVoucherConfigs/${id}/${version}`,
    method: 'delete',
  })
}

// 根据id 查询详情
export function fontListCost(id) {
  return request({
    url: `/costVoucherConfigs/${id}`,
    method: 'get',
  })
}

// 修改保存
export function updateListCost(params) {
  return request({
    url: `/costVoucherConfigs/${params.id}/${params.version}`,
    method: 'put',
    data: params,
  })
}

/** 分页查询费用单据付款带明细 */
export function costDetailList(data) {
  return request({
    url: `/costVouchers/pageDetail`,
    method: 'post',
    data,
  })
}

//  =================== 项目配置 ====================
// 获取列表
export function menuList(data) {
  return request({
    url: `/costVoucherConfigOthers/page`,
    method: 'post',
    data,
  })
}

// 新增项目
export function menuSaveList(params) {
  return request({
    url: `/costVoucherConfigOthers`,
    method: 'post',
    data: params,
  })
}

// 修改项目
export function menuUpdateList(params) {
  return request({
    url: `/costVoucherConfigOthers/${params.id}/${params.version}`,
    method: 'put',
    data: params,
  })
}

// 删除
export function menuDelete(id, version) {
  return request({
    url: `/costVoucherConfigOthers/${id}/${version}`,
    method: 'delete',
  })
}

// 根据id 查询详情
export function menuQueryById(id) {
  return request({
    url: `/costVoucherConfigOthers/${id}`,
    method: 'get',
  })
}

// ================== 根据id 查询详情 =================
// 获取其他费用编码
export function otherCodeList() {
  return request({
    url: `/voucherCode/costVoucherOther`,
    method: 'get',
  })
}

// 新增
export function otherAddSave(data) {
  return request({
    url: `/costVoucherOthers`,
    method: 'post',
    data,
  })
}

/** 分页数据带明细 */
export function otherListDetail(data) {
  return request({
    url: `/costVoucherOthers/pageDetail`,
    method: 'post',
    data,
  })
}

/**
 * 分页不带明细
 * @param data
 */
export const otherVoucherAudit = (data) => {
  return request({
    url: '/costVoucherOthers/page',
    method: 'post',
    data,
  })
}

// 其他项目修改
export function otherupdateList(data) {
  return request({
    url: `/costVoucherOthers/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 项目删除
export function deleteMethod(id, v) {
  return request({
    url: `/costVoucherOthers/${id}/${v}`,
    method: 'delete',
  })
}

// 其他项目移除
export function moterDelete(id, v) {
  return request({
    url: `/costVoucherOthers/detail/${id}/${v}`,
    method: 'delete',
  })
}

// 其他费用请求详情数据
export const othercostDetailId = (id) => {
  return request({
    url: `/costVoucherOther/get/${id}`,
    method: 'get',
  })
}

// 审核
export const othercostAudit = (id, v) => {
  return request({
    url: `/costVoucherOthers/check/${id}/${v}`,
    method: 'put',
  })
}

// 导出全部新增
export const othercostExport = (obj) => {
  return request({
    url: '/costVoucherOther/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 反审核
export const othercostAuditThe = (id, v) => {
  return request({
    url: `/costVoucherOthers/unCheck/${id}/${v}`,
    method: 'put',
  })
}

// 付款
export const otherPayment = (params) => {
  return request({
    url: `/costVoucherOthers/pay/${params.id}/${params.version}`,
    method: 'put',
    data: params,
  })
}

// ===================== 其他项目收款单 ================
// 新增保存
export const otherPaySave = (data) => {
  return request({
    url: `/costVoucherOtherPayments`,
    method: 'post',
    data,
  })
}
// 修改保存
export const otherPayupdate = (data) => {
  return request({
    url: `/costVoucherOtherPayments/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 删除单据
export const otherPaydelete = (id, v) => {
  return request({
    url: `/costVoucherOtherPayments/${id}/${v}`,
    method: 'delete',
  })
}

// 审核
export const otherPayAudit = (id, version) => {
  return request({
    url: `/costVoucherOtherPayments/check/${id}/${version}`,
    method: 'put',
  })
}

// 导出全部新增
export const otherPayExport = (obj) => {
  return request({
    url: '/costVoucherOtherPayment/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// 反审核
export const otherPaytheAudit = (voucherCode, version) => {
  return request({
    url: `/costVoucherOtherPayments/unCheck/${voucherCode}/${version}`,
    method: 'put',
  })
}

// 删除单据一条
export const otherPaydeleteOne = (id, version) => {
  return request({
    url: `/costVoucherOtherPayments/${id}/${version}`,
    method: 'delete',
  })
}

// 上一单想，下一单请求的数据
export const otherOrdeListDetail = (data) => {
  return request({
    url: `/costVoucherOtherPayments/pageDetail`,
    method: 'post',
    data,
  })
}

// 分页查询数据最外层列表
export const otherpayOrdeList = (data) => {
  return request({
    url: `/costVoucherOtherPayments/page`,
    method: 'post',
    data,
  })
}

// 创建单据编号
export const costVoucherOther = () => {
  return request({
    url: `/costVoucherOthers/createCode`,
    method: 'get',
  })
}
// 项目单据收款流水号
export const otherpaymentCodeVou = (params) => {
  return request({
    url: `/costVoucherOtherPayment/payee`,
    method: 'put',
    params,
  })
}

// 费用付款-更改部门时，反显租赁合同编码以及门店地址
export const getContractByDepId = (params) => {
  return request({
    url: `/storeLeasingAmortization/getContractCodeAndAddress`,
    method: 'get',
    params,
  })
}
