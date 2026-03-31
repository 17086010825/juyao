/*
 * @Author: bowen
 * @Date: 2022-09-21 09:39:01
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 20:00:59
 * @Description: file content
 */
import { request } from './export'

// todo 保证金序时薄
export function bondList(data) {
  return request({
    url: '/bondBooks/page',
    method: 'post',
    data,
  })
}
// todo 保证金序时薄（优化)
export function newBondList(data) {
  return request({
    url: '/bondExpends/pageBond',
    method: 'post',
    data,
  })
}
// * 期初保证金序时薄
export function beginBondList(data) {
  return request({
    url: '/bondPeriods/page',
    method: 'post',
    data,
  })
}

// 缴纳保证金序时薄
export function paymentBondList(data) {
  return request({
    url: '/bondPays/page',
    method: 'post',
    data,
  })
}

// [保存] 期初保证金(期初)
export function saveBegin(data) {
  return request({
    url: '/bondPeriods',
    method: 'post',
    data,
  })
}

// [更新] 期初保证金(期初)
export function updateBegin(data) {
  return request({
    url: `/bondPeriods/${data.id}`,
    method: 'put',
    data,
  })
}

// [保存] 期初保证金（缴纳）
export function savePayment(data) {
  return request({
    url: '/bondPays',
    method: 'post',
    data,
  })
}
// [更新] 期初保证金（缴纳）
export function updatePayment(data) {
  return request({
    url: `/bondPays/${data.id}`,
    method: 'put',
    data,
  })
}

// 缴纳保证金保存和更新
export function moneySaveAndUpdate(data) {
  return request({
    url: '/happenBond/saveAndUpdate',
    method: 'post',
    data,
  })
}

// 保证金查询
export function queryById(id) {
  return request({
    url: '/happenBond/queryById',
    method: 'get',
    params: { id },
  })
}
// 删除期初保证金
export function deleteBond(id, version) {
  return request({
    url: `/bondPeriods/${id}/${version}`,
    method: 'delete',
  })
}
// 审核期初保证金
export function verifyBeginningStatus(id) {
  return request({
    url: `/bondPays/check/${id}`,
    method: 'put',
  })
}

// 审核缴纳保证金
export function verifyPayStatus(id) {
  return request({
    url: `/bondPeriods/check/${id}`,
    method: 'put',
  })
}

// 支出审核
export const verifyBondExpends = (id) => {
  return request({
    url: `/bondExpends/check/${id}`,
    method: 'put',
  })
}

// 获取保证金人员(期初)
export const beginBondUserList = (userName = '') => {
  return request({
    url: '/bondPeriods/listAllBondUser',
    method: 'get',
    params: { userName } as any,
  })
}

// 查询保证金人员(缴纳)
export function listAllBondUser(userName = '') {
  return request({
    url: `/bondPays/listAllBondUser/${userName}`,
    method: 'get',
  })
}

// 退还
export function checkReturn(id) {
  return request({
    url: '/happenBond/checkReturn',
    method: 'put',
    params: { id },
  })
}

// 验证期初是否存在缴纳
export function checkBeginningByUserId(id) {
  return request({
    url: '/happenBondPeriod/checkBeginningByUserId',
    method: 'get',
    params: { id },
  })
}
// ================= 支付 ==================
// todo 获取列表
export function payBeginningList(data) {
  return request({
    url: '/bondExpends/page',
    method: 'post',
    data,
  })
}
// 退还
export function paycheckReturn(params) {
  return request({
    url: '/happenBondPay/checkReturn',
    method: 'put',
    params,
  })
}
// 删除缴纳
export function payDelete(id, version) {
  return request({
    url: `/bondPays/${id}/${version}`,
    method: 'delete',
  })
}
// 支付保证金的更=更新与保存
export function paysaveAndUpdate(data) {
  return request({
    url: `/bondExpends/${data.id ? `/${data.id}` : 'saveAndUpdate'}`,
    method: data.id ? 'put' : 'post',
    data,
  })
}

// 支付保证金的审核
export function paystatus(params) {
  return request({
    url: '/happenBondPay/status',
    method: 'put',
    params,
  })
}
// 支付详情导出按钮
export function exportDetailById(data) {
  return request({
    url: '/happenBondPay/exportDetailById',
    method: 'post',
    data,
    responseType: 'blob',
  })
}

// 支付保证金的查询
export function payFontById(params) {
  return request({
    url: '/happenBondPay/queryById',
    method: 'get',
    params,
  })
}

// 支付保证金的支付按钮提交
export function paymentSumbit(data) {
  return request({
    url: '/bondExpends/payment',
    method: 'put',
    data,
  })
}

// 获取所有银行(unable...)
export const getBankList = () => {
  return request({
    url: `/bankDepts/list`,
    method: 'get',
  })
}

// 查询所有股东和大股东集合(期初)
export const getBeginShareHolderList = () => {
  return request({
    url: '/happenBondPeriod/getShareholderList',
    method: 'get',
  })
}

// 查询所有股东和大股东集合(缴纳)
export const getPaymentShareHolderList = () => {
  return request({
    url: '/happenBond/getShareholderList',
    method: 'get',
  })
}

// 根据保证金id查询保证金详情(期初)
export const getBeginBondShareDetail = ({ id }) => {
  return request({
    url: `/bondPeriods/${id}`,
    method: 'get',
  })
}

// 根据保证金id查询保证金详情（缴纳）
export const getPaymentBondShareDetail = (params) => {
  return request({
    url: `/bondPays/${params.id}`,
    method: 'get',
  })
}

// 根据userId查询主表的期末金额
export const getFinalTermBond = (params) => {
  return request({
    url: '/happenBondPay/getFinalTermBonds',
    method: 'get',
    params,
  })
}

// todo 查询可支付保证金明细
export const getDefrayDetails = (params, flag = 'add') => {
  return request({
    url: `/bondExpends/${
      flag !== 'edit' ? 'getDefrayDetails' : 'getUpDefrayDetails'
    }`,
    method: 'post',
    data: params,
  })
}

// 支付保证金-根据id查询保证金详情
export const getPaymentBond = (params) => {
  return request({
    url: `/bondExpends/${params.id}`,
    method: 'get',
    params,
  })
}

// 支付保证金-删除
export const deletePaymentBond = (id) => {
  return request({
    url: `/happenBondPay/delete/${id}`,
    method: 'delete',
  })
}

// 缴纳保证金-根据id查询明细
export const getHappenBondDetail = (params) => {
  return request({
    url: `/happenBond/queryPaymentById`,
    method: 'get',
    params,
  })
}

// 所选的保证金-储备金id和支出金额计算明细。修改时需要传editId
export const getPayDetail = (params) => {
  return request({
    url: `/happenBondPay/getPayDetail`,
    method: 'get',
    params,
  })
}

// 选择支出项后确认时校验及返回提交数据，hbsdList必传（hbsdList需传bondId和disburseBond），修改时需要传id
export const affirmAcquireDetail = (data) => {
  return request({
    url: `/bondExpends/affirmAcquireDetail`,
    method: 'post',
    data,
  })
}
