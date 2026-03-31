/*
 * @Author: bowen
 * @Date: 2022-09-06 14:07:36
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-07 16:30:07
 * @Description: file content
 */

import { http } from '../utils/http'
const request = async (options): Promise<any> => {
  const res = await http.request(options.method, options.url, {
    params: options.params,
    data: options.data,
  })
  return res
}

// 部门列表
export function deptList(obj) {
  return request({
    url: '/department/list',
    method: 'get',
    params: obj,
  })
}

// 部门新增
export function deptAdd(obj) {
  return request({
    url: '/department/add',
    method: 'post',
    data: obj,
  })
}

// 顶级部门列表
export function deptRootList(data = {}) {
  return request({
    url: `/adminDepartments/list`,
    method: 'post',
    data,
  })
}

// 部门管理-列表new
export function sysDeptRootList(data) {
  return request({
    url: `/department/selectRootList`,
    method: 'post',
    data,
  })
}

// 部门修改
export function deptUpdate(obj) {
  return request({
    url: '/department/update',
    method: 'put',
    data: obj,
  })
}

// 设置坐标
export function deptUpdatePosition(obj) {
  return request({
    url: '/department/updatePosition',
    method: 'put',
    data: obj,
  })
}

// 部门的子部门集合
export function deptChildId(parentId) {
  return request({
    url: `/department/children/${parentId}`,
    method: 'get',
  })
}

// 删除部门
export function deptDelete(id) {
  return request({
    url: `/department/delete/${id}`,
    method: 'delete',
  })
}

// 待分配部门
export function partitionPending(warZoneId, parDeptId) {
  return request({
    url: `/warZoneDept/partition/pending/${warZoneId}/${parDeptId}`,
    method: 'get',
  })
}

// 根据门店id获取精耕小区列表
export function getHighQualityVillage(params) {
  return request({
    url: `/department/precision/village/list`,
    method: 'post',
    params,
  })
}

// 新增&&修改 门店精耕小区
export function editHighQualityVillage(data) {
  return request({
    url: `/department/precision/village`,
    method: 'post',
    data,
  })
}
