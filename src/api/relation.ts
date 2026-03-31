/*
 * @Author: bowen
 * @Date: 2022-09-22 09:51:46
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-22 09:51:46
 * @Description: file content
 */

import { request } from './export'

// 提取保证金列表
export function listHappenBondRelation1(data) {
  return request({
    url: '/happenBondExtract/listHappenBondRelation',
    method: 'post',
    data,
  })
}

// 提取保证金驳回

export function extractRevocation(params) {
  return request({
    url: '/happenBondExtract/extractRevocation',
    method: 'put',
    params,
  })
}
// 退还保证金列表
export function listHappenBondRelation2(data) {
  return request({
    url: '/happenBondRelation/listHappenBondRelation',
    method: 'post',
    data,
  })
}

// 保存提取保证金
export function extractSave(data) {
  return request({
    url: '/happenBondExtract/extractSave',
    method: 'post',
    data,
  })
}

// 提取保证金审核
export function state(id) {
  return request({
    url: '/happenBondRelation/state',
    method: 'put',
    params: { id },
  })
}

// 提取保证金审核（新）
export function stateNew(id) {
  return request({
    url: '/happenBondExtract/state',
    method: 'put',
    params: { id },
  })
}

// 根据id获取提取保证金
export function queryById(id) {
  return request({
    url: '/happenBondRelation/queryById',
    method: 'get',
    params: { id },
  })
}

// 根据id获取提取保证金（优化后接口）
export function newQueryById(id) {
  return request({
    url: '/happenBondExtract/queryById',
    method: 'get',
    params: { id },
  })
}

// 提取保证金删除
export function relationDelete(id) {
  return request({
    url: `/happenBondRelation/delete/${id}`,
    method: 'delete',
  })
}

// 获取保证金人员
export function listHappenBondByUserName(params) {
  return request({
    url: '/happenBondExtract/listHappenBondByUserName',
    method: 'get',
    params,
  })
}
// 获取保证金人员
export function listByDealCode(dealCode) {
  return request({
    url: '/happenBondRelation/listByDealCode',
    method: 'get',
    params: { dealCode },
  })
}

// 退还保证金
export function returnBond(id) {
  return request({
    url: '/happenBondRelation/returnBond',
    method: 'put',
    params: { id },
  })
}

// 提取退还类型枚举
export function bondTypeEnum() {
  return request({
    url: '/happenBondExtract/enums',
    method: 'get',
  })
}
