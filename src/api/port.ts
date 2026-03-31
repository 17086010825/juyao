/*
 * @Author: bowen
 * @Date: 2022-09-13 08:40:40
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 08:52:43
 * @Description: 端口管理
 */

import { http } from '../utils/http'

const request = async (options): Promise<any> => {
  const res = await http.request(options.method, options.url, {
    params: options.params,
    data: options.data,
  })
  return res
}

// 单个数据字典查询
export const dicDataOne = (dicCode) => {
  return request({
    url: `/dicData/one/${dicCode}`,
    method: 'get',
  })
}

// 列表
export const portList = (data) => {
  return http.post(`/portInfos/page`, { data })
}

// 删除
export const portDelete = (id, version) => {
  return http.delete(`/portInfos/${id}/${version}`)
}

// 根据code和商品名称查询商品
export const portQueryByCodeAndName = (params) => {
  return http.get(`/portInfo/queryByCodeAndName`, {
    params,
  })
}

// 详情
export const portQueryById = (id) => {
  return http.get(`/portInfos/${id}`)
}

// 保存
export const portSave = (data) => {
  return http.post(`/portInfos`, {
    data,
  })
}

// 更新
export const portUpdate = (id, data) => {
  return http.put(`/portInfos/${id}`, {
    data,
  })
}

// ==================== 缴费管理 ==================== //
// 列表
export const payList = (data) => {
  return http.post(`/portPays/page`, {
    data,
  })
}

// 删除
export const payDelete = (id, version) => {
  return http.delete(`/portPays/${id}/${version}`)
}

// 详情
export const payQueryById = (params) => {
  return request({
    url: `/portPay/queryById`,
    method: 'get',
    params,
  })
}

// 保存
export const paySave = (data) => {
  return request({
    url: `/portPays`,
    method: 'post',
    data,
  })
}

// 更新
export const payUpdate = (id, data) => {
  return request({
    url: `/portPays/${id}`,
    method: 'put',
    data,
  })
}

// 审核
export const payStatus = (id, version) => {
  return request({
    url: `/portPays/check/${id}/${version}`,
    method: 'put',
  })
}
// 付款
export const payment = (id, version, data) => {
  return request({
    url: `/portPays/pay/${id}/${version}`,
    method: 'put',
    data,
  })
}
// ==================== 端口申请 ==================== //
// 列表
export const listByUserId = (params) => {
  return request({
    url: `/portWarrant/listByUserId`,
    method: 'get',
    params,
  })
}

// 根据经纪人Id查询经纪人所在店的店长
export const queryDeptUser = (params) => {
  return request({
    url: `/user/queryDeptUserByUserId`,
    method: 'get',
    params,
  })
}

// 申请列表
export const applyList = (data) => {
  return request({
    url: `/portApplyVerifies/page`,
    method: 'post',
    data,
  })
}

// 审核列表
export const portCheckList = (data) => {
  return request({
    url: `/portApplyVerifies/check/page`,
    method: 'post',
    data,
  })
}

// 作废
export const applyDelete = (id, version) => {
  return request({
    url: `/portApplyVerifies/toVoid/${id}/${version}`,
    method: 'put',
  })
}

// 详情
export const applyQueryById = (id) => {
  return request({
    url: `/portApplyVerifies/${id}`,
    method: 'get',
  })
}

// 保存
export const applySave = (data) => {
  return request({
    url: `/portApplyVerifies`,
    method: 'post',
    data,
  })
}

// 更新
export const applyUpdate = (id, data) => {
  return request({
    url: `/portApplyVerifies/${id}`,
    method: 'put',
    data,
  })
}

// 审核
export const applyStatus = (data) => {
  return request({
    url: `/portApplyVerifies/check`,
    method: 'put',
    data,
  })
}

// 反审核
export const noStatus = (id, version) => {
  return request({
    url: `/portApplyVerifies/unCheck/${id}/${version}`,
    method: 'put',
  })
}

// 审批
export const examine = (data) => {
  return request({
    url: `/portApplyVerify/examine`,
    method: 'put',
    data,
  })
}

// 驳回
export const portReject = (data) => {
  return request({
    url: `/portApplyVerifies/reject`,
    method: 'put',
    data,
  })
}

// 导出全部
export const portApplyExport = (obj) => {
  return request({
    url: '/portApplyVerify/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// ==================== 收费管理 ==================== //
// 列表
export const chargeList = (data) => {
  return request({
    url: `/portCharges/page`,
    method: 'post',
    data,
  })
}
// 获取所有银行
export const bankDeptListAll = () => {
  return request({
    url: `/bankDepts/list`,
    method: 'get',
  })
}

// ==================== 每日对账 ==================== //
// 详情列表
export const detailList = (data) => {
  return request({
    url: `/portApplyVerifies/verify/page`,
    method: 'post',
    data,
  })
}

// 通过，不通过
export const detailStatus = (data) => {
  return request({
    url: `/portVerify/status`,
    method: 'put',
    data,
  })
}

// 统计列表
export const verifyList = (data) => {
  return request({
    url: `/portApplyVerifies/statistics`,
    method: 'post',
    data,
  })
}

// 审核
export const portChargeStatus = (id, version) => {
  return request({
    url: `/portCharges/check/${id}/${version}`,
    method: 'put',
  })
}

// 反审核
export const chargeNoStatus = (id, version) => {
  return request({
    url: `/portCharges/unCheck/${id}/${version}`,
    method: 'put',
  })
}

// 收费
export const portCharge = (id, version, data) => {
  return request({
    url: `/portCharges/charge/${id}/${version}`,
    method: 'put',
    data,
  })
}
// ==================== 结算统计 ==================== //
// 列表
export const billList = (data) => {
  return request({
    url: `/portBills/page`,
    method: 'post',
    data,
  })
}

// 生成账单
export const createBill = (data) => {
  return request({
    url: `/portBills`,
    method: 'post',
    data,
  })
}

// 详情信息读取
export const billDetail = (data) => {
  return request({
    url: `/portBill/queryDetailed`,
    method: 'post',
    data,
  })
}

// 结算
export const billAccount = (params) => {
  return request({
    url: `/portBill/Account`,
    method: 'put',
    params,
  })
}

// 查看
export const portBillQueryView = (data) => {
  return request({
    url: `/portBill/queryView`,
    method: 'post',
    data,
  })
}

// 导出
// export const portBillExport = (data) => {
//   return request({
//     url: `/portBill/export`,
//     method: 'post',
//     data,
//     responseType: 'arraybuffer',
//   })
// }

export const portBillExport = (data) => {
  return request({
    url: `/portBills/export`,
    method: 'post',
    data,
    responseType: 'blob',
  })
}

// 结算
export const portBillAccount = (id, version) => {
  return request({
    url: `/portBills/account/${id}/${version}`,
    method: 'put',
  })
}

// 详情
export const portBillQueryById = (id) => {
  return request({
    url: `/portBills/${id}`,
    method: 'get',
  })
}

// 端口审批文职门店配置-列表
export const getClerkList = (data) => {
  return request({
    url: '/setClerkPort/listClerk',
    method: 'post',
    data,
  })
}

// 新增端口门店审批
export const addClerk = (data) => {
  return request({
    url: '/setClerkPort/saveSetClerkPort',
    method: 'post',
    data,
  })
}

// 修改端口门店审批
export const updateClerk = (data) => {
  return request({
    url: '/setClerkPort/updateSetClerkPort',
    method: 'put',
    data,
  })
}

// 查询文职审批待分配部门
export const getCheckedDept = (setClerkPortId) => {
  return request({
    url: `/setClerkPort/modification/${setClerkPortId}`,
    method: 'get',
  })
}

// 查询文职审批部门可分配的门店
export const getUndistributedShop = (data) => {
  return request({
    url: `/setClerkPort/partition/pending`,
    method: 'post',
    data,
  })
}

// 删除文职审批门店记录
export const delectClerk = (setClerkPortId) => {
  return request({
    url: `/setClerkPort/delete/${setClerkPortId}`,
    method: 'delete',
  })
}

// ==================== 申请确认 ==================== //
// 列表
export const listPortWarrant = (data) => {
  return request({
    url: `/portApplyVerifies/warrant/page`,
    method: 'post',
    data,
  })
}

// 审批状态变更
export const examineWarrant = (data) => {
  return request({
    url: `/portWarrant/examineWarrant`,
    method: 'put',
    data,
  })
}

// 校验端口审核数据是否发生变更
export const checkDataChanged = (data) => {
  return request({
    url: `/portApplyVerify/updateCheck`,
    method: 'put',
    data,
  })
}

// 校验端口审核数据是否发生变更
export const checkPortVerify = (params) => {
  return request({
    url: `/portApplyVerify/getWar`,
    method: 'get',
    params,
  })
}

// 根据人员id查询绑定的相关信息
export const getApplyByUserId = (params) => {
  return request({
    url: `/portApplyVerify/queryByUserId`,
    method: 'get',
    params,
  })
}

// 端口收费管理-驳回
export const portChargeReject = (id, version) => {
  return request({
    url: `/portCharges/reject/${id}/${version}`,
    method: 'put',
  })
}

// =================端口绑定合同查询

// 端口绑定合同列表
export const listPortBind = (data) => {
  return request({
    url: `/portBind/listPortBind`,
    method: 'post',
    data,
  })
}

// 端口合同解绑
export const unbound = (query) => {
  return request({
    url: `/portBind/unbound`,
    method: 'put',
    params: query,
  })
}
