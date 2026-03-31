import { request } from './export'
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-20 14:31:57
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-18 14:14:31
 * @FilePath: \juyao-platform\src\api\shopRent.ts
 * @Description: 门店租赁
 */
import { http } from '../utils/http'
export const request = async (options): Promise<any> => {
  const res = await http.request(options.method, options.url, {
    params: options.params,
    data: options.data,
  })
  return res
}
const baseURL = 'http://192.168.0.10:8083'
/** 列表页 */
// 门店租赁列表
export function getStoreLeaseList(data) {
  return request({
    url: `/storeLeasingDetails/page`,
    method: 'post',
    data,
  })
}

// 门店租赁合同新增
export function storeLeasingSave(data) {
  return request({
    url: `/storeLeasingDetails`,
    method: 'post',
    data,
  })
}

// 门店租赁合同修改
export function storeLeasingUpdate(id, data) {
  return request({
    url: `/storeLeasingDetails/${id}`,
    method: 'put',
    data,
  })
}

// 门店租赁合同删除
export function storeLeasingDel(id, version) {
  return request({
    url: `/storeLeasingDetails/${id}/${version}`,
    method: 'delete',
  })
}
// 审核操作
export function updateToExamine(id) {
  return request({
    url: `/storeLeasingDetails/check/${id}`,
    method: 'put',
  })
}
// 详情/回显
export function storeLeasingGet(id) {
  return request({
    url: `/storeLeasingDetails/${id}`,
    method: 'get',
  })
}

// 获取门店信息
export function getDepartment(departId) {
  return request({
    url: `/storeLeasingDetails/department/${departId}`,
    method: 'get',
  })
}

/** 付款单 */
// 修改采暖费 物业
export function updateHeatingCost(id, data) {
  return request({
    url: `storeCollections/${id}`,
    method: 'put',
    data,
  })
}

// 付款
export function paymentUpdatePayment(id, data) {
  return request({
    url: `/storeLeasingPayments/payment/${id}`,
    method: 'put',
    data,
  })
}

// 收款列表
export function storeLeaseCollection(data) {
  return request({
    url: `/storeCollections/page`,
    method: 'post',
    data,
  })
}

// 付款列表
export function storeLeaseCollectionAndPaymentList(data) {
  return request({
    url: `/storeLeasingPayments/page`,
    method: 'post',
    data,
  })
}
// 删除
export function storeLeaseCollectionAndPaymentDel(id) {
  return request({
    url: `/storeLeaseCollectionAndPayment/storeLeaseCollectionAndPaymentDel/${id}`,
    method: 'put',
  })
}
// 新增
export function storeLeaseCollectionAndPaymentSave(data) {
  return request({
    url: `/storeLeaseCollectionAndPayment/storeLeaseCollectionAndPaymentSave`,
    method: 'post',
    data,
  })
}
// 修改
export function storeLeaseCollectionAndPaymentUpdate(data) {
  return request({
    url: `/storeLeaseCollectionAndPayment/storeLeaseCollectionAndPaymentUpdate`,
    method: 'post',
    data,
  })
}

// 付款单详情
export function storeLeasePaymentDetails(id) {
  return request({
    url: `/storeLeasingPayments/${id}`,
    method: 'get',
  })
}

// 复核,反复核,审核,反审核
export function paymentUpdateToExamine(id, type) {
  return request({
    url: `/storeLeasingPayments/${id}/${type}`,
    method: 'put',
  })
}
/** 分租合同 */
// list
export function storeSubletLeasingPage(data) {
  return request({
    url: `/storeSublets/page`,
    method: 'post',
    data,
  })
}

// 删除
export function storeSubletLeasingDel(id, version) {
  return request({
    url: `/storeSublets/${id}/${version}`,
    method: 'delete',
  })
}
// 新增
export function storeSubletLeasingSave(data) {
  return request({
    url: `/storeSubletLeasingDetail/storeSubletLeasingSave`,
    method: 'post',
    data,
  })
}
// 修改
export function storeSubletLeasingUpdate(data) {
  return request({
    url: `/storeSubletLeasingDetail/storeSubletLeasingUpdate`,
    method: 'post',
    data,
  })
}
// 审核/反审核
export function updateSubToExamine(id) {
  return request({
    url: `/storeSublets/check/${id}`,
    method: 'put',
  })
}
// 详情/回显
export function storeSubletLeasingGet(id) {
  return request({
    // url: `/storeSubletLeasingDetail/getDepartment/${id}`,
    url: `/storeSublets/${id}`,
    method: 'get',
  })
}

// 获取门店信息
export function getSubDepartment(id) {
  return request({
    url: `/storeSublets/dept/${id}`,
    method: 'get',
  })
}

/** 门店摊销 */
// 查询
export function getAmortizationStore(data) {
  return request({
    // url: `${baseURL}/amortizationStore/get`,
    url: `/storeLeasingAmortization/pageList`,
    method: 'post',
    data,
  })
}
// 分页查询（新）
export function pageList(data) {
  return request({
    url: `/storeAmortizations/page`,
    method: 'post',
    data,
  })
}

// 新增
export function addRootShop(data) {
  return request({
    url: `/storeAmortizations/addRootShop`,
    method: 'post',
    data,
  })
}

// 新增子级
export function addSubordinateShop(data) {
  return request({
    url: `/storeAmortizations/addSubordinateShop`,
    method: 'post',
    data,
  })
}

// 修改（新）
export function editById(id, data) {
  return request({
    url: `/storeAmortizations/${id}`,
    method: 'put',
    data,
  })
}

// 审核
export function storeLeasingAmortizationUpdateToExamine(data) {
  return request({
    url: `storeLeasingAmortization/updateToExamine`,
    method: 'POST',
    params: data,
  })
}

// 详情
export function getStoreLeasingAmortization(id) {
  return request({
    url: `/storeAmortizations/${id}`,
    method: 'get',
  })
}

// 根据门店名称模糊查询门店信息(查已有的)
export function selectDepartment(params) {
  return request({
    url: `/storeLeasingAmortization/selectDepartment`,
    method: 'get',
    params,
  })
}

// 新增根门店时查询租赁合同，并返回部门和店长信息
export function managerAndContract(deptName) {
  return request({
    url: `/storeAmortizations/deptName/${deptName}`,
    method: 'get',
  })
}

// 新增下级门店时查询部门和店长信息
export function getSubordinateManager(groupingId, parentId) {
  return request({
    url: `/storeAmortizations/${groupingId}/${parentId}`,
    method: 'get',
  })
}

// 获取门店信息
export function getStoreManager(params) {
  return request({
    url: `/storeLeasingAmortization/getUser`,
    method: 'get',
    params,
  })
}
// 获取合同编号和地址
export function storeLeasingAmortizationGetAddress(params) {
  return request({
    url: `/storeLeasingAmortization/getAddress`,
    method: 'get',
    params,
  })
}

// 根据收付款编号获取详情
export function storeLeaseCollectionAndPaymentDocumentNoGet(depId) {
  return request({
    url: `/storeAmortizations/depId/${depId}`,
    method: 'get',
  })
}

// 摊销数据新增
export function storeAmortizationDocumentSave(data) {
  return request({
    url: `/storeAmortizationDocument/storeAmortizationDocumentSave`,
    method: 'post',
    data,
  })
}

// 房租兑费摊销列表

export function storeAmortizationDocumentPage(data) {
  return request({
    url: `/storeDocuments/page`,
    method: 'post',
    data,
  })
}

// 房租兑费修改审核开始时间

export function updateStartDate(id, startDate) {
  return request({
    url: `/storeDocuments/date/${id}/${startDate}`,
    method: 'put',
  })
}

// 房租兑费摊销 审核操作
export function storeAmortizationDocumentUpdateToExamine(id) {
  return request({
    url: `/storeDocuments/check/${id}`,
    method: 'put',
  })
}

// 房租兑费摊销详情 获取详情
export function getStoreAmortizationDocument(id) {
  return request({
    url: `/storeDocuments/${id}`,
    method: 'get',
  })
}

// 房租兑费摊销单据详情 获取单据详情
export function storeAmortizationDataGetList(params) {
  return request({
    url: `storeAmortizationData/getList`,
    method: 'get',
    params,
  })
}

// 房租兑费-查询房租兑费日摊明细
export function storeDocuments(id) {
  return request({
    url: `storeDocuments/details/${id}`,
    method: 'get',
  })
}

// 回显 门店成交比例
export function storeLeasingAmortizationUpdateScale(params) {
  return request({
    url: '/storeLeasingAmortization/updateScale',
    method: 'get',
    params,
  })
}
// 修改门店成交比例
export function storeLeasingAmortizationUpdateModify(data) {
  return request({
    url: 'storeLeasingAmortization/updateModify',
    method: 'post',
    data,
  })
}

// 摊销门店管理 删除
export function deleteById(id) {
  return request({
    url: `/storeAmortizations/${id}`,
    method: 'delete',
  })
}

// 门店租赁合同 续签
export function storeLeasingDetailUpdateStoreLeaseTerm(data) {
  return request({
    url: '/storeLeasingDetail/updateStoreLeaseTerm',
    method: 'post',
    data,
  })
}

// 费用摊销 列表
export function storeExpensesAmortizationPage(data) {
  return request({
    url: '/storeExpensesAmortization/page',
    method: 'post',
    data,
  })
}

// 物品摊销 列表
export function storeItemsAmortizationPage(data) {
  return request({
    url: '/storeItemsAmortizations/page',
    method: 'post',
    data,
  })
}

// 物品摊销 修改地址 修改
export function storeItemsAmortizationUpdate(params) {
  return request({
    url: '/storeItemsAmortization/update',
    method: 'post',
    params,
  })
}

// 物品摊销 修改地址 查询枚举
export function storeItemsAmortizationGetStoreLeasingAmortization(params) {
  return request({
    url: '/storeItemsAmortization/getStoreLeasingAmortization',
    method: 'get',
    params,
  })
}

// 费用摊销 修改地址 查询枚举
export function storeExpensesAmortizationGetStoreLeasingAmortization(params) {
  return request({
    url: '/storeExpensesAmortization/getStoreLeasingAmortization',
    method: 'get',
    params,
  })
}

// 费用摊销 修改地址 修改
export function storeExpensesAmortizationUpdate(params) {
  return request({
    url: '/storeExpensesAmortization/update',
    method: 'post',
    params,
  })
}
// 费用摊销 详情
export function storeExpensesAmortizationGetList(data) {
  return request({
    url: `/storeExpensesAmortization`,
    method: 'post',
    data,
  })
}

// 物品摊销 详情
export function storeItemsAmortizationGetList(
  documentNo,
  groupingId,
  materialCode,
) {
  return request({
    url: `/storeItemsAmortizations/${documentNo}/${groupingId}/${materialCode}`,
    method: 'get',
  })
}

/** 装修兑费摊销 */
// 列表
export function storeDecorationAmortizationPage(data) {
  return request({
    url: '/storeDecorations/page',
    method: 'post',
    data,
  })
}

// 审核
export const verifyStore = (id) => {
  return http.request({
    url: `/storeDecorations/check/${id}`,
    method: 'put',
  })
}

// 审核/反审核
export function storeDecorationAmortizationUpdateToExamine(id) {
  return request({
    url: `/storeDocuments/check/${id}`,
    method: 'put',
  })
}
// 反审核
export function storeDocumentsNoCheck(id) {
  return request({
    url: `/storeDocuments/nocheck/${id}`,
    method: 'put',
  })
}
// 详情
export function storeDecorationAmortizationGetStoreDecorationDetails(id) {
  return request({
    url: `/storeDecorations/${id}`,
    method: 'get',
  })
}
// 详情详情
export function storeDecorationDataGetStoreDecorationData(params) {
  return request({
    url: 'storeDecorationData/getStoreDecorationData',
    method: 'get',
    params,
  })
}
// 修改时间
export function storeDecorationAmortizationUpdateTime(id, data) {
  return request({
    url: `storeDecorations/time/${id}`,
    method: 'put',
    data,
  })
}

// 门店租赁合同 修改乙方信息
export function storeLeasingDetailEditDeptMessage(id, data) {
  return request({
    url: `/storeLeasingDetails/party/${id}`,
    method: 'put',
    data,
  })
}
// 门店租赁合同 新增期间信息
export function storeLeasingDetailAddStoreLeaseTerm(id, data) {
  return request({
    url: `/storeLeasingDetails/term/${id}`,
    method: 'post',
    data,
  })
}

// 门店租赁合同 修改期间信息
export function storeLeasingDetailEditStoreLeaseTerm(id, data) {
  return request({
    url: `/storeLeasingDetails/term/${id}`,
    method: 'put',
    data,
  })
}

// 门店租赁合同 删除期间信息
export function storeLeasingDetailEStoreLeaseTerm(id, version) {
  return request({
    url: `/storeLeasingDetails/term/${id}/${version}`,
    method: 'delete',
  })
}

// 门店分租合同 根据房屋租赁合同code查询分组合同甲方信息
export function storeSubletLeasingDetailgetFirstPartyByCode() {
  return request({
    url: `/storeSubletLeasingDetail/getFirstPartyByCode`,
    method: 'get',
  })
}

// 门店分租合同 新增期间信息
export function storeSubletLeasingDetailAddStoreLeaseTerm(subletId, data) {
  return request({
    url: `storeSublets/term/${subletId}`,
    method: 'post',
    data,
  })
}

// 门店分租合同 修改期间信息
export function storeSubletLeasingDetailEditStoreLeaseTerm(id, data) {
  return request({
    url: `/storeSublets/term/${id}`,
    method: 'put',
    data,
  })
}

// 门店分租合同 新增合同
export function storeSublets(data) {
  return request({
    url: `/storeSublets`,
    method: 'post',
    data,
  })
}

// 门店分租合同 修改合同
export function storeSubletsEdit(id, data) {
  return request({
    url: `/storeSublets/${id}`,
    method: 'put',
    data,
  })
}

// 门店分租合同 新增合同
export function storeSubletLeasingDetailEStoreLeaseTerm(id) {
  return request({
    url: `/storeSublets`,
    method: 'post',
  })
}

// 门店分租合同 删除期间信息
export function storeSubletsDelete(id, subletId, version) {
  return request({
    url: `/storeSublets/${id}/${subletId}/${version}`,
    method: 'delete',
  })
}

// 装修费摊销-日摊销明细
export function getAmortizationDetail(params) {
  return request({
    url: `/storeDecorationAmortization/getDateByDetailId`,
    method: 'get',
    params,
  })
}

// 房租兑费摊销-日摊销明细
export function getAmortizationRendDetail(params) {
  return request({
    url: `/storeAmortizationDocument/getDateByDetailId`,
    method: 'get',
    params,
  })
}

// 门店租赁合同-修改提前缴费时间
export function editRentPaymentDay(id, day) {
  return request({
    url: `/storeLeasingDetails/payment/${id}/${day}`,
    method: 'put',
  })
}

// 门店分租合同-修改提前缴费时间
export function editLeasePaymentDay(id, day) {
  return request({
    url: `/storeSublets/payment/${id}/${day}`,
    method: 'put',
  })
}

// 门店分租合同-修改备注信息
export function editLeaseRemark(id, remark) {
  return request({
    url: `/storeSublets/remark/${id}/${remark}`,
    method: 'put',
  })
}

// 门店租赁合同-修改备注信息
export function editRentRemark(id, remark) {
  return request({
    url: `/storeLeasingDetails/editRemark/${id}/${remark}`,
    method: 'put',
  })
}

// 门店租赁合同-追加合同图片
export function addToRentContractImg(data) {
  return request({
    url: `/storeLeasingDetails/image`,
    method: 'post',
    data,
  })
}

// 门店分租合同-追加合同图片
export function addToLeaseContractImg(id, data) {
  return request({
    url: `/storeSublets/image/${id}`,
    method: 'put',
    data,
  })
}

// 调店查询可选合同集合
export function getValidContract(data) {
  return request({
    url: `/storeAmortizations/transfer/page`,
    method: 'post',
    data,
  })
}
// 调店查询可选摊销树目标集合
export function getValidShop(data) {
  return request({
    url: `/storeAmortizations/validShopPage`,
    method: 'post',
    data,
  })
}
// 调店
export function exchangeShop(data) {
  return request({
    url: `/storeAmortizations/exchangeShop`,
    method: 'put',
    data,
  })
}
// 闭店
export function closeShop(id, closeTime) {
  return request({
    url: `/storeAmortizations/close/${id}/${closeTime}`,
    method: 'put',
  })
}
// 撤销闭店
export function revocationClossShop(id) {
  return request({
    url: `/storeAmortizations/revoke/${id}`,
    method: 'put',
  })
}
// 房租兑费摊销（关闭摊销）
export function closeAmortization(id, params) {
  return request({
    url: `/storeDocuments/close/${id}`,
    method: 'put',
    params,
  })
}
// 装修费摊销（关闭摊销）
export function closeStoreAmortization(id, params) {
  return request({
    url: `/storeDecorations/close/${id}`,
    method: 'put',
    params,
  })
}
