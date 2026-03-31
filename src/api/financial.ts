/*
 * @Author: bowen
 * @Date: 2022-09-14 15:25:46
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-27 09:15:44
 * @Description: 金融
 */

import { request } from './export'
// 银行卡信息
export const bankCardList = () => {
  return request({
    url: '/bankCard/list',
    method: 'get',
  })
}

// 菜单：序时簿中心/成本单据序时簿/成本单据序时簿列表
// 获取头部筛选项内容 /dealQuittance/searchCondition/{type} 成本单据是2
export const searchCondition = (type) => {
  return request({
    url: `/dealQuittance/searchCondition/${type}`,
    method: 'get',
  })
}

// 菜单：序时簿中心/成本单据序时簿/成本单据序时簿列表/成本单据序时簿详情
// ==================== 基本信息 ==================== //
// 基本信息
export const contractDealSecBasic = (dealId) => {
  return request({
    url: `/dealSecond/basic/${dealId}`,
    method: 'get',
  })
}

// 变更房源
export const changeHousing = (params) => {
  return request({
    url: `/dealSecond/change/housing`,
    method: 'put',
    params,
  })
}

// 合同模板内容
export const dealSecondEcho = (dealId, tpId) => {
  return request({
    url: `/dealSecond/echo/${dealId}/${tpId}`,
    method: 'get',
  })
}

// 分类合同模板
export const templateList = (tpType) => {
  return request({
    url: `/dealPrintTemplate/list/${tpType}`,
    method: 'get',
  })
}

// 生成合同文本
export const pdfSave = (obj) => {
  return request({
    url: `/dealSecond/pdf/save`,
    method: 'post',
    params: obj,
  })
}

// 购房费用预算 枚举
export const dealBudgetEnumeration = () => {
  return request({
    url: '/dealBudget/enumeration',
    method: 'get',
  })
}

// 购房费用预算 查看
export const dealBudgetQuery = (dealId) => {
  return request({
    url: `/dealBudget/query/${dealId}`,
    method: 'get',
  })
}

// 购房费用预算 新增
export const dealBudgetSave = (obj) => {
  return request({
    url: '/dealBudget/save',
    method: 'post',
    data: obj,
  })
}

// 购房费用预算 修改数据读取
export const budgetModification = (dealId) => {
  return request({
    url: `/dealBudget/modification/${dealId}`,
    method: 'get',
  })
}

// 购房费用预算 修改
export const dealBudgetUpdate = (obj) => {
  return request({
    url: '/dealBudget/update',
    method: 'put',
    data: obj,
  })
}

// 查询所有所属行
export const queryListAll = () => {
  return request({
    url: '/bankManagebankDepts/queryListAll',
    method: 'get',
  })
}

// 佣金计算
export const dealQuittanceCommission = (dealId) => {
  return request({
    url: `/dealSecVoucher/commission/${dealId}`,
    method: 'get',
  })
}

// 第一房源保护设置
export const housingProtection = () => {
  return request({
    url: `/user/firstHousingProtection`,
    method: 'get',
  })
}

// 获取分成理由 中介 agency 金融 finance
export const separateType = (type) => {
  return request({
    url: `/dealSeparateSet/separateType/${type}`,
    method: 'get',
  })
}

// 分成人设置新增
export const dealSeparateSetSave = (obj) => {
  return request({
    url: '/dealSeparateSet/save',
    method: 'post',
    data: obj,
  })
}

// 分成人修改信息获取
export const dealSeparateSetList = (dealId, type) => {
  return request({
    url: `/dealSeparateSet/list/${dealId}/${type}`,
    method: 'get',
  })
}

// 分成人修改 保存
export const dealSeparateSetUpdate = (obj) => {
  return request({
    url: '/dealSeparateSet/update',
    method: 'put',
    data: obj,
  })
}

// 分成人审核
export const dealSeparateSetCheck = (dealId, type) => {
  return request({
    url: `/dealSeparateSet/check/${dealId}/${type}`,
    method: 'put',
  })
}

// 分成人反审核
export const dealSeparateSetReverseCheck = (dealId, type) => {
  return request({
    url: `/dealSeparateSet/reverseCheck/${dealId}/${type}`,
    method: 'put',
  })
}

// 关联合同 新增
export const relationSave = (mainDealId) => {
  return request({
    url: `/dealSecond/relation/save/${mainDealId}`,
    method: 'get',
  })
}

// 关联合同 查看
export const dealSecondRelations = (dealId) => {
  return request({
    url: `/dealSecond/relations/${dealId}`,
    method: 'get',
  })
}

// 查看电话
export const viewPhones = (dealId) => {
  return request({
    url: `/dealSecond/viewPhones/${dealId}`,
    method: 'get',
  })
}

// 新增电话
export const guestClientTelAdd = (obj) => {
  return request({
    url: '/guestClientTel/add',
    method: 'post',
    data: obj,
  })
}

// 修改电话
export const updateTel = (obj) => {
  return request({
    url: '/guestClientTel/updateTel',
    method: 'put',
    data: obj,
  })
}

// 删除电话
export const deleteTel = (obj) => {
  return request({
    url: '/guestClientTel/delete',
    method: 'delete',
    data: obj,
  })
}

// 贷款修改数据读取
export const loanModification = (dealId) => {
  return request({
    url: `/dealTransfer/loan/modification/${dealId}`,
    method: 'get',
  })
}

// 设置贷款
export const loanSet = (obj) => {
  return request({
    url: '/dealTransfer/loan/set',
    method: 'put',
    data: obj,
  })
}

// 贷款申请状态查询
export const loanQuerySta = (code) => {
  return request({
    // 测试
    // url: `/lender/querySta/${code}`,
    // 正式
    url: `/lender/querySta/${code}`,
    method: 'get',
  })
}

// 图片上传
export const lenderUpload = (data) => {
  return request({
    // 测试
    // url: `/lender/uploadTo`,
    // 正式
    url: `/lender/upload`,
    method: 'post',
    data,
  })
}
// ==================== 中介金融类收款单 ==================== //
// 总表数据
export const getReceipt = (dealId) => {
  return request({
    url: `/sec/receipt/overview/${dealId}`,
    method: 'get',
  })
}

// 实收新增
export const receiptSave = (obj) => {
  return request({
    url: '/sec/receipt/save',
    method: 'post',
    data: obj,
  })
}

// 新增数据获取
export const receiptAddition = (dealId) => {
  return request({
    url: `/sec/receipt/addition/${dealId}`,
    method: 'get',
  })
}

// 修改数据获取
export const receiptModification = (voucherCode) => {
  return request({
    url: `/sec/receipt/modification/${voucherCode}`,
    method: 'get',
  })
}

// 单据修改
export const receiptUpdate = (obj) => {
  return request({
    url: '/sec/receipt/update',
    method: 'put',
    data: obj,
  })
}

// 枚举数据
export const receiptEnum = () => {
  return request({
    url: '/sec/receipt/enum',
    method: 'get',
  })
}

// 单据列表
export const receiptVouchers = (obj) => {
  return request({
    url: '/sec/receipt/vouchers',
    method: 'post',
    data: obj,
  })
}

// 作废
export const receiptDelete = (voucherCode) => {
  return request({
    url: `/sec/receipt/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 反作废
export const receiptReverseDelete = (voucherCode) => {
  return request({
    url: `/sec/receipt/reverseDelete/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const receiptCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/receipt/check/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const receiptReverseCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/receipt/check/reverse/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 单据打印数据获取
export const receiptPrint = (voucherCode) => {
  return request({
    url: `/sec/receipt/print/${voucherCode}`,
    method: 'get',
  })
}

// 欠款打印数据获取
export const printOwed = (dealId) => {
  return request({
    url: `/sec/receipt/print/owed/${dealId}`,
    method: 'get',
  })
}
// 列表搜索条件枚举获取
export const receiptSearchCondition = () => {
  return request({
    url: '/sec/receipt/searchCondition',
    method: 'get',
  })
}

// 列表数据
export const receiptList = (obj) => {
  return request({
    url: '/sec/receipt/books',
    method: 'post',
    data: obj,
  })
}

// 全部导出
export const receiptExport = (obj) => {
  return request({
    url: '/sec/receipt/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// ==================== 定金保管单 ==================== //
// 总表数据
export const depositOverview = (dealId) => {
  return request({
    url: `/sec/deposit/overview/${dealId}`,
    method: 'get',
  })
}

// 单据列表数据
export const depositVouchers = (obj) => {
  return request({
    url: '/sec/deposit/vouchers',
    method: 'post',
    data: obj,
  })
}

// 新增
export const depositSave = (obj) => {
  return request({
    url: '/sec/deposit/save',
    method: 'post',
    data: obj,
  })
}

// 修改过户流程名称
export const updateScheme = (dealId, schemeId) => {
  return request({
    url: `/dealTransfer/update/scheme/${dealId}/${schemeId}`,
    method: 'put',
  })
}

// 新增验证
export const depositAddition = (dealId) => {
  return request({
    url: `/sec/deposit/addition/${dealId}`,
    method: 'get',
  })
}

// 修改数据获取
export const depositModification = (id) => {
  return request({
    url: `/sec/deposit/modification/${id}`,
    method: 'get',
  })
}

// 修改
export const depositUpdate = (obj) => {
  return request({
    url: '/sec/deposit/update',
    method: 'put',
    data: obj,
  })
}

// 打印数据获取
export const depositPrint = (voucherCode) => {
  return request({
    url: `/sec/deposit/print/${voucherCode}`,
    method: 'get',
  })
}

// 搜索条件
export const depositSearchCondition = () => {
  return request({
    url: '/sec/deposit/searchCondition',
    method: 'get',
  })
}

// 列表
export const depositBooks = (obj) => {
  return request({
    url: '/sec/deposit/books',
    method: 'post',
    data: obj,
  })
}

// 作废
export const depositDelete = (voucherCode) => {
  return request({
    url: `/sec/deposit/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 反作废
export const depositReverseDelete = (voucherCode) => {
  return request({
    url: `/sec/deposit/reverseDelete/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const depositCheck = (voucherCode) => {
  return request({
    url: `/sec/deposit/check/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const depositReverseCheck = (voucherCode) => {
  return request({
    url: `/sec/deposit/check/reverse/${voucherCode}`,
    method: 'put',
  })
}

// 全部导出
export const depositExport = (obj) => {
  return request({
    url: '/sec/deposit/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// ==================== 定金保管返还单 ==================== //
// 获取总表数据
export const restitutionOverview = (dealId) => {
  return request({
    url: `/sec/restitution/overview/${dealId}`,
    method: 'get',
  })
}

// 单据列表
export const restitutionVouchers = (obj) => {
  return request({
    url: '/sec/restitution/vouchers',
    method: 'post',
    data: obj,
  })
}

// 新增数据读取
export const restitutionAddition = (depositCode) => {
  return request({
    url: `/sec/restitution/addition/${depositCode}`,
    method: 'get',
  })
}

// 新增
export const restitutionSave = (obj) => {
  return request({
    url: '/sec/restitution/save',
    method: 'post',
    data: obj,
  })
}

// 修改数据读取
export const restitutionModification = (voucherId) => {
  return request({
    url: `/sec/restitution/modification/${voucherId}`,
    method: 'get',
  })
}

// 修改
export const restitutionUpdate = (obj) => {
  return request({
    url: '/sec/restitution/update',
    method: 'put',
    data: obj,
  })
}

// 打印数据获取
export const restitutionPrint = (voucherCode) => {
  return request({
    url: `/sec/restitution/print/${voucherCode}`,
    method: 'get',
  })
}

// 作废
export const restitutionDelete = (voucherCode) => {
  return request({
    url: `/sec/restitution/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 反作废
export const restitutionReverseDelete = (voucherCode) => {
  return request({
    url: `/sec/restitution/reverseDelete/${voucherCode}`,
    method: 'put',
  })
}

// 复核
export const restitutionReviewCheck = (voucherCode) => {
  return request({
    url: `/sec/restitution/reviewCheck/${voucherCode}`,
    method: 'put',
  })
}

// 反复核
export const restitutionReverseReview = (voucherCode) => {
  return request({
    url: `/sec/restitution/reverseReview/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const restitutionCheck = (voucherCode) => {
  return request({
    url: `/sec/restitution/check/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const restitutionReverseCheck = (voucherCode) => {
  return request({
    url: `/sec/restitution/check/reverse/${voucherCode}`,
    method: 'put',
  })
}

// 搜索条件
export const restitutionSearchCondition = () => {
  return request({
    url: '/sec/restitution/searchCondition',
    method: 'get',
  })
}

// 列表
export const restitutionBooks = (obj) => {
  return request({
    url: '/sec/restitution/books',
    method: 'post',
    data: obj,
  })
}

// 全部导出
export const restitutionExport = (obj) => {
  return request({
    url: '/sec/restitution/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// ==================== 成本单据 ==================== //
// 获取总表数据
export const costOverview = (dealId) => {
  return request({
    url: `/sec/cost/overview/${dealId}`,
    method: 'get',
  })
}

// 获取单据列表
export const costVouchers = (obj) => {
  return request({
    url: '/sec/cost/vouchers',
    method: 'post',
    data: obj,
  })
}

// 金融枚举
export const costEnum = () => {
  return request({
    url: '/financeNewVoucher/cost/enum',
    method: 'get',
  })
}

// 二手成本枚举
export const dealCostEnum = () => {
  return request({
    url: '/dealSecVoucher/cost/enum',
    method: 'get',
  })
}

// 一手交易枚举
export const oneHandcostEnum = () => {
  return request({
    url: '/dealNewsHouseCost/cost/enum',
    method: 'get',
  })
}

// 新增成本 判断
export const costAddition = (dealId) => {
  return request({
    url: `/sec/cost/addition/${dealId}`,
    method: 'get',
  })
}

// 新增
export const costSave = (obj) => {
  return request({
    url: '/sec/cost/save',
    method: 'post',
    data: obj,
  })
}

// 获取修改数据
export const costModification = (voucherCode) => {
  return request({
    url: `/sec/cost/modification/${voucherCode}`,
    method: 'get',
  })
}

// 修改
export const costUpdate = (obj) => {
  return request({
    url: '/sec/cost/update',
    method: 'put',
    data: obj,
  })
}

// 作废
export const costDelete = (voucherCode) => {
  return request({
    url: `/sec/cost/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 反作废
export const costReverseDelete = (voucherCode) => {
  return request({
    url: `/sec/cost/reverseDelete/${voucherCode}`,
    method: 'put',
  })
}

// 复核
export const costReviewCheck = (voucherCode) => {
  return request({
    url: `/sec/cost/reviewCheck/${voucherCode}`,
    method: 'put',
  })
}

// 反复核
export const costReverseReview = (voucherCode) => {
  return request({
    url: `/sec/cost/reverseReview/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const costCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/cost/check/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const costReverseCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/cost/check/reverse/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 搜索条件
export const costSearchCondition = () => {
  return request({
    url: '/sec/cost/searchCondition',
    method: 'get',
  })
}

// 列表
export const costBooks = (obj) => {
  return request({
    url: '/sec/cost/books',
    method: 'post',
    data: obj,
  })
}

// 获取初始信息
export const costNum = (obj) => {
  return request({
    url: '/dealQuittance/cost/num',
    method: 'get',
    params: obj,
  })
}

// 成本单据最新有效数据
export const costLatestValid = (dealId) => {
  return request({
    url: `/dealQuittance/cost/latestValid/${dealId}`,
    method: 'get',
  })
}

// 全部导出
export const costExport = (obj) => {
  return request({
    url: '/sec/cost/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// ==================== 成本付款单 ==================== //
// 总表数据
export const costPayOverview = (dealId) => {
  return request({
    url: `/sec/costPay/overview/${dealId}`,
    method: 'get',
  })
}

// 新增数据读取
export const costPayAddition = (dealId) => {
  return request({
    url: `/sec/costPay/addition/${dealId}`,
    method: 'get',
  })
}

// 新增数据保存
export const costPaySave = (obj) => {
  return request({
    url: `/sec/costPay/save`,
    method: 'post',
    data: obj,
  })
}

// 获取单据列表
export const costPayVouchers = (obj) => {
  return request({
    url: `/sec/costPay/vouchers`,
    method: 'post',
    data: obj,
  })
}

// 审批通过
export const costPayApproved = (voucherCode) => {
  return request({
    url: `/sec/costPay/examine/approved/${voucherCode}`,
    method: 'put',
  })
}

// 审批驳回
export const costPayRejected = (voucherCode, obj) => {
  return request({
    url: `/sec/costPay/examine/rejected/${voucherCode}`,
    method: 'put',
    params: obj,
  })
}

// 作废
export const costPayDelete = (voucherCode) => {
  return request({
    url: `/sec/costPay/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 复核
export const costPayReviewCheck = (voucherCode) => {
  return request({
    url: `/sec/costPay/reviewCheck/${voucherCode}`,
    method: 'put',
  })
}

// 反复核
export const costPayReverseReview = (voucherCode) => {
  return request({
    url: `/sec/costPay/reverseReview/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const costPayCheck = (voucherCode) => {
  return request({
    url: `/sec/costPay/check/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const costPayReverseCheck = (voucherCode) => {
  return request({
    url: `/sec/costPay/check/reverse/${voucherCode}`,
    method: 'put',
  })
}

// 修改数据读取
export const costPayModification = (dealId, voucherCode) => {
  return request({
    url: `/sec/costPay/modification/${dealId}/${voucherCode}`,
    method: 'get',
  })
}

// 修改
export const costPayUpdate = (obj) => {
  return request({
    url: `/sec/costPay/update`,
    method: 'put',
    data: obj,
  })
}

// 获取所有银行
export const bankDeptListAll = () => {
  return request({
    url: `/bankDepts/list`,
    method: 'get',
  })
}

// 打款
export const costPayRemittance = (obj) => {
  return request({
    url: `/sec/costPay/remittance`,
    method: 'put',
    data: obj,
  })
}

// 序时簿搜索条件
export const costPaySearchCondition = () => {
  return request({
    url: `/sec/costPay/searchCondition`,
    method: 'get',
  })
}

// 序时簿列表
export const costPayBooks = (obj) => {
  return request({
    url: `/sec/costPay/books`,
    method: 'post',
    data: obj,
  })
}

// 全部导出
export const costPayExport = (obj) => {
  return request({
    url: '/sec/costPay/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}
// ==================== 折单单据 ==================== //
// 获取总表数据
export const discountOverview = (dealId) => {
  return request({
    url: `/sec/discount/overview/${dealId}`,
    method: 'get',
  })
}

// 单据列表
export const discountVouchers = (obj) => {
  return request({
    url: '/sec/discount/vouchers',
    method: 'post',
    data: obj,
  })
}

// 新增数据读取
export const discountAddition = (dealId) => {
  return request({
    url: `/sec/discount/addition/${dealId}`,
    method: 'get',
  })
}

// 新增
export const discountSave = (obj) => {
  return request({
    url: '/sec/discount/save',
    method: 'post',
    data: obj,
  })
}

// 修改数据读取
export const discountModification = (voucherCode) => {
  return request({
    url: `/sec/discount/modification/${voucherCode}`,
    method: 'get',
  })
}

// 修改
export const discountUpdate = (obj) => {
  return request({
    url: '/sec/discount/update',
    method: 'put',
    data: obj,
  })
}

// 作废
export const discountDelete = (voucherCode) => {
  return request({
    url: `/sec/discount/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 反作废
export const discountReverseDelete = (voucherCode) => {
  return request({
    url: `/sec/discount/reverseDelete/${voucherCode}`,
    method: 'put',
  })
}

// 复核
export const discountReviewCheck = (voucherCode) => {
  return request({
    url: `/sec/discount/reviewCheck/${voucherCode}`,
    method: 'put',
  })
}

// 反复核
export const discountReverseReview = (voucherCode) => {
  return request({
    url: `/sec/discount/reverseReview/${voucherCode}`,
    method: 'put',
  })
}

// 审核
export const discountCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/discount/check/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const discountReverseCheck = (dealId, voucherCode) => {
  return request({
    url: `/sec/discount/check/reverse/${dealId}/${voucherCode}`,
    method: 'put',
  })
}

// 搜索条件
export const discountSearchCondition = () => {
  return request({
    url: '/sec/discount/searchCondition',
    method: 'get',
  })
}

// 列表
export const discountBooks = (obj) => {
  return request({
    url: '/sec/discount/books',
    method: 'post',
    data: obj,
  })
}

// 获取最新数据
export const discountLatestValid = (dealId) => {
  return request({
    url: `/dealQuittance/discount/latestValid/${dealId}`,
    method: 'get',
  })
}

// 获取初始数据
export const discountNum = (obj) => {
  return request({
    url: '/dealQuittance/discount/num',
    method: 'get',
    params: obj,
  })
}

// 全部导出
export const discountExport = (obj) => {
  return request({
    url: '/sec/discount/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// ==================== 折单付款单 ==================== //
// 总表数据读取
export const discountPayOverview = (dealId) => {
  return request({
    url: `/sec/discountPay/overview/${dealId}`,
    method: 'get',
  })
}

// 单据列表读取
export const discountPayVouchers = (obj) => {
  return request({
    url: `/sec/discountPay/vouchers`,
    method: 'post',
    data: obj,
  })
}

// 新增数据读取
export const discountPayAddition = (dealId) => {
  return request({
    url: `/sec/discountPay/addition/${dealId}`,
    method: 'get',
  })
}

// 新增数据保存
export const discountPaySave = (obj) => {
  return request({
    url: `/sec/discountPay/save`,
    method: 'post',
    data: obj,
  })
}

// 修改数据读取
export const discountPayModification = (dealId, voucherCode) => {
  return request({
    url: `/sec/discountPay/modification/${dealId}/${voucherCode}`,
    method: 'get',
  })
}

// 修改数据保存
export const discountPayUpdate = (obj) => {
  return request({
    url: `/sec/discountPay/update`,
    method: 'put',
    data: obj,
  })
}

// 复核
export const discountPayReviewCheck = (voucherCode) => {
  return request({
    url: `/sec/discountPay/reviewCheck/${voucherCode}`,
    method: 'put',
  })
}

// 反复核
export const discountPayReverseReview = (voucherCode) => {
  return request({
    url: `/sec/discountPay/reverseReview/${voucherCode}`,
    method: 'put',
  })
}

// 作废
export const discountPayDelete = (voucherCode) => {
  return request({
    url: `/sec/discountPay/delete/${voucherCode}`,
    method: 'delete',
  })
}

// 审核
export const discountPayCheck = (voucherCode) => {
  return request({
    url: `/sec/discountPay/check/${voucherCode}`,
    method: 'put',
  })
}

// 反审核
export const discountPayReverseCheck = (voucherCode) => {
  return request({
    url: `/sec/discountPay/check/reverse/${voucherCode}`,
    method: 'put',
  })
}

// 打印数据获取
export const discountPayPrint = (voucherCode) => {
  return request({
    url: `/sec/discountPay/print/${voucherCode}`,
    method: 'get',
  })
}

// 打款
export const discountPayRemittance = (obj) => {
  return request({
    url: `/sec/discountPay/remittance`,
    method: 'put',
    data: obj,
  })
}

// 序时簿搜索条件
export const discountPaySearchCondition = () => {
  return request({
    url: `/sec/discountPay/searchCondition`,
    method: 'get',
  })
}

// 序时簿列表
export const discountPayBooks = (obj) => {
  return request({
    url: `/sec/discountPay/books`,
    method: 'post',
    data: obj,
  })
}

// 全部导出
export const discountPayExport = (obj) => {
  return request({
    url: '/sec/discountPay/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
  })
}

// ==================== 过户 ==================== //
// 过户模板
export const transferSchemeList = (data) => {
  return request({
    url: '/transfer/scheme/list',
    method: 'post',
    data,
  })
}

// 过户模板
export const transferNodeList = (data) => {
  return request({
    url: '/transferNode/list',
    method: 'post',
    data,
  })
}

// 模板内数据读取
export const transferProcessList = (schemeId) => {
  return request({
    url: `/transfer/process/list/${schemeId}`,
    method: 'get',
  })
}

// 保存过户流程
export const dealTransferSave = (obj) => {
  return request({
    url: '/dealTransfer/save',
    method: 'post',
    data: obj,
  })
}

// 过户列表
export const dealTransferList = (dealId) => {
  return request({
    url: `/dealTransfer/list/${dealId}`,
    method: 'get',
  })
}

// 获取编辑数据
export const dealTransferModification = (dealId) => {
  return request({
    url: `dealTransfer/modification/${dealId}`,
    method: 'get',
  })
}

// 修改 保存
export const dealTransferUpdate = (obj) => {
  return request({
    url: '/dealTransfer/update',
    method: 'put',
    data: obj,
  })
}

// 添加备注
export const remarkAdd = (obj) => {
  return request({
    url: '/dealTransfer/remark/add',
    method: 'put',
    params: obj,
  })
}

// 变更过户节点状态
export const syncStatusComplete = (processId) => {
  return request({
    url: `/dealTransfer/syncStatus/complete/${processId}`,
    method: 'put',
  })
}

// 设置产权办理人
export const transactorEquity = (obj) => {
  return request({
    url: '/dealTransfer/transactor/equity',
    method: 'post',
    data: obj,
  })
}

// 设置贷款办理人
export const transactorLoan = (obj) => {
  return request({
    url: '/dealTransfer/transactor/loan',
    method: 'post',
    data: obj,
  })
}

// 办理人查询(loan,equity)
export const transactorQuery = (obj) => {
  return request({
    url: '/dealTransfer/transactor/query',
    method: 'get',
    params: obj,
  })
}

// 修改过户状态
export const dealTransferSyncStatus = (obj) => {
  return request({
    url: '/dealTransfer/syncStatus',
    method: 'put',
    data: obj,
  })
}

// 结案
export const dealTransferClosed = (dealId) => {
  return request({
    url: `/dealTransfer/closed/${dealId}`,
    method: 'put',
  })
}

// 利润提成计算
export const royaltiesSave = (obj) => {
  return request({
    url: `/dealFlashShare/royalties/save`,
    method: 'post',
    params: obj,
  })
}
// ==================== 跟进 ==================== //
// 跟进列表
export const dealFollowList = (obj) => {
  return request({
    url: '/dealFollow/list',
    method: 'get',
    params: obj,
  })
}

// 删除跟进
export const dealFollowDelete = (id) => {
  return request({
    url: `/dealFollow/delete/${id}`,
    method: 'delete',
  })
}

// 新增跟进
export const dealFollowSave = (obj) => {
  return request({
    url: '/dealFollow/save',
    method: 'post',
    data: obj,
  })
}

// ==================== 文件扫描件 ==================== //
// 获取图片类型
export const dealImageTypes = () => {
  return request({
    url: '/dealImage/types',
    method: 'get',
  })
}

// 图片上传
export const dealImageUpload = (obj) => {
  return request({
    url: '/dealImage/upload',
    method: 'post',
    data: obj,
  })
}

// 新一手成交 文件扫描件
export function newdealImageUpload(data) {
  return request({
    url: `/dealFlashAgencyImage/save`,
    method: 'post',
    data,
  })
}

// 文件扫描件列表
export function dealNewsImageList(obj) {
  return request({
    url: `/dealFlashAgencyImage/list`,
    method: 'post',
    data: obj,
  })
}

// 获取图片列表
export const dealImageQuery = (dealId) => {
  return request({
    url: `/dealImage/query/${dealId}`,
    method: 'get',
  })
}

// 删除图片
export const dealImageDelete = (obj) => {
  return request({
    url: '/dealImage/delete',
    method: 'delete',
    data: obj,
  })
}
// ==================== 成本对照 ==================== //
// 成本对照序时簿列表
export const statsOverview = (obj) => {
  return request({
    url: '/dealSecond/stats/overview',
    method: 'post',
    data: obj,
  })
}
// ==================== 通用方法 ==================== //
// 通用单据枚举
export const dealSecVoucherEnum = () => {
  return request({
    url: '/dealSecVoucher/enum',
    method: 'get',
  })
}

// 状态校验
export const checkStatus = (obj) => {
  return request({
    url: '/dealSecVoucher/checkStatus',
    method: 'get',
    params: obj,
  })
}

// 作废单据
export const dealQuittanceDelete = (receiptCode) => {
  return request({
    url: `/dealQuittance/delete/${receiptCode}`,
    method: 'delete',
  })
}

// 反作废单据
export const reverseDelete = (type, receiptCode) => {
  return request({
    url: `/dealQuittance/reverseDelete/${type}/${receiptCode}`,
    method: 'put',
  })
}

// 复核
export const reviewCheck = (receiptCode) => {
  return request({
    url: `/dealQuittance/reviewCheck/${receiptCode}`,
    method: 'put',
  })
}

// 反复核
export const reverseReviewCheck = (receiptCode) => {
  return request({
    url: `/dealQuittance/reverseReviewCheck/${receiptCode}`,
    method: 'put',
  })
}

// 审核
export const dealQuittanceCheck = (receiptCode) => {
  return request({
    url: `/dealQuittance/check/${receiptCode}`,
    method: 'put',
  })
}

// 反审核
export const reverseCheck = (receiptCode) => {
  return request({
    url: `/dealQuittance/reverseCheck/${receiptCode}`,
    method: 'put',
  })
}

// 校验当前状态
// export const checkStatus = (obj) => {
//   return request({
//     url: '/dealQuittance/checkStatus',
//     method: 'get',
//     params: obj
//   })
// }

// 获取枚举数据
export const dicDataEnum = (name) => {
  return request({
    url: `/dicData/enum/${name}`,
    method: 'get',
  })
}

// 获取多个枚举数据
export const enumMultiple = (names) => {
  return request({
    url: `/dicData/enum/multiple/${names}`,
    method: 'get',
  })
}

// 付款单状态校验
export const dealSecPaymentCheck = (operation, data) => {
  return request({
    url: `/dealSecPayment/check/${operation}`,
    method: 'get',
    params: data,
  })
}

// 校验关联状态
export const relationCheck = (voucherCode) => {
  return request({
    url: `/dealSecVoucher/relationCheck/${voucherCode}`,
    method: 'get',
  })
}

// 过户统计
export const dealTransferStats = (obj) => {
  return request({
    url: `/dealTransfer/stats`,
    method: 'post',
    data: obj,
  })
}
// ==================== 银行基本信息 ==================== //
// 查询所有银行
export const bankManageQueryListAll = () => {
  return request({
    url: `/bankDepts/list`,
    method: 'get',
  })
}

// 新增银行
export const bankDeptSave = (obj) => {
  return request({
    url: `/bankDepts`,
    method: 'post',
    data: obj,
  })
}

// 获取列表
export const bankDeptList = (obj) => {
  return request({
    url: `/bankDepts/page`,
    method: 'post',
    data: obj,
  })
}

// 删除
export const bankDeptDelete = (id, version) => {
  return request({
    url: `/bankDepts/${id}/${version}`,
    method: 'delete',
  })
}

// 修改-读取
export const bankDeptModification = (id) => {
  return request({
    url: `/bankDepts/${id}`,
    method: 'get',
  })
}

// 修改-保存
export const bankDeptUpdate = (obj) => {
  return request({
    url: `/bankDepts/${obj.id}/${obj.version}`,
    method: 'put',
    data: obj,
  })
}

// ==================== 日志 ==================== //
// 日志列表
export const dealLogPreList = (dealCode) => {
  return request({
    url: `/dealLogPre/list/${dealCode}`,
    method: 'get',
  })
}

// ==================== 发票号 ==================== //
// 列表
export const billDistributeList = (obj) => {
  return request({
    url: `/billDistribute/list`,
    method: 'post',
    data: obj,
  })
}

// 新增保存
export const billDistributeSave = (obj) => {
  return request({
    url: `/billDistribute/save`,
    method: 'post',
    params: obj,
  })
}

// 分发保存
export const distributeSave = (obj) => {
  return request({
    url: `/billDistribute/distribute`,
    method: 'put',
    params: obj,
  })
}

// 作废
export const billDistributeDelete = (id) => {
  return request({
    url: `/billDistribute/delete/${id}`,
    method: 'delete',
  })
}

// 日志列表
export const billDistributeLog = (obj) => {
  return request({
    url: `/billDistribute/log`,
    method: 'get',
    params: obj,
  })
}

// 最新未分配发票号
export const unDistributeLatest = () => {
  return request({
    url: `/billDistribute/unDistribute/latest`,
    method: 'get',
  })
}

// 同步金蝶
export const syncBatchSync = (data) => {
  return request({
    url: `/bankDept/batchSync`,
    method: 'post',
    data,
  })
}

// （二手交易：成本付款单）单据打印数据获取
export const secondPayCost = (voucherCode) => {
  return request({
    url: `/sec/costPay/print/${voucherCode}`,
    method: 'get',
  })
}
// （金融交易：成本付款单）单据打印数据获取
export const financePrint = (voucherCode) => {
  return request({
    url: `/financeNewVoucher/financePrint/${voucherCode}`,
    method: 'get',
  })
}

// 一手序时簿-垫佣序时簿-list
export const cushionList = (data) => {
  return request({
    url: `/dealsNewHouse/listCushion`,
    method: 'post',
    data,
  })
}

// 一手序时簿-垫佣序时簿-审核通过
export const verifyPassCommission = (params) => {
  return request({
    url: `/dealsNewHouse/checkYesApplyCommission`,
    method: 'put',
    params,
  })
}

// 一手序时簿-垫佣序时簿-审核驳回
export const verifyRejectCommission = (params) => {
  return request({
    url: `/dealsNewHouse/checkNoApplyCommission`,
    method: 'put',
    params,
  })
}

// 闪卖列表校验是否新增
export const verifyDealSecondSave = (dealId) => {
  return request({
    url: `/dealFlash/verifyDealSecondSave/${dealId}`,
    method: 'get',
  })
}

// bankCode
export const bankManagesListData = () => {
  return request({
    url: `/bankManages/listData`,
    method: 'get',
  })
}
