/*
 * @Description: 物料管理
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 10:16:45
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-08 14:09:58
 */
import * as R from 'ramda'
import { http } from '../utils/http'

/**
 * @author 吴东宇
 * @描述 装修
 */

function getRequest(data = {}) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return str
}
const request = function (data: any) {
  return http.request(data.method, data.url, data)
}

/**
 * @描述 物料 主材
 */

// 数据列表查询
export function getMaterialList(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationMaterials/getDetailList${str}`,
    method: 'get',
  })
}

// 主材：树状列表查询
export function getTreeList(params) {
  return request({
    url: `/decorationMaterials/getTreeList`,
    method: 'get',
    params,
  })
}

// 新增物料(类别 二级 列表)
export function addMaterials(data) {
  return request({
    url: `/decorationMaterials/addMaterialsTree`,
    method: 'post',
    data,
  })
}

// 修改物料树(类别 二级 列表)
export const updateMaterialTree = (data) => {
  return request({
    url: `/decorationMaterials/updateForVoByTree`,
    method: 'post',
    data,
  })
}

// 新增物料（三级）
export const addMaterialTree = (data) => {
  return request({
    url: `/decorationMaterials/addMaterialsLast`,
    method: 'post',
    data,
  })
}

// 修改物料（三级）
export const editMaterialTree = (data) => {
  return request({
    url: `/decorationMaterials/updateForVoByLast`,
    method: 'post',
    data,
  })
}

// 查询详情（回显数据用）
export function getContentById(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationMaterials/getContentById${str}`,
    method: 'get',
  })
}

// 撤销修改物料（三级物料）
export const revokeEditMaterial = (params) => {
  return request({
    url: `/decorationMaterials/editBackout`,
    method: 'get',
    params,
  })
}

// 删除物料(类别 二级 列表)
export function deleteMaterial(params) {
  return request({
    url: `/decorationMaterials/delete`,
    method: 'get',
    params,
  })
}

// 获取字典(供应商 银行 工种 等)
export function materialDic(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationMaterials/searchCondition${str}`,
    method: 'get',
  })
}
// 主材审核列表
export const getAuditMaterial = (params) => {
  return request({
    url: `/decorationMaterials/getAuditDetailList`,
    method: 'get',
    params,
  })
}

// 行政经理审核主材信息
export const auditMaterial = (params) => {
  return request({
    url: `/decorationMaterials/audit`,
    method: 'get',
    params,
  })
}
// ------------物料-主材 END-------------------------------
/**
 * @描述 物料人工
 */
// 查
export function getArtificialList(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationManpower/getDetailList${str}`,
    method: 'get',
  })
}

// 删
export function deleteArtificial(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationManpower/delete${str}`,
    method: 'get',
  })
}

// 新增 装修-人工
export const addArtificial = (data) => {
  return request({
    url: `/decorationManpower/addMaterials`,
    method: 'post',
    data,
  })
}

// 修改 装修-人工
export const updateArtificial = (data) => {
  return request({
    url: `/decorationManpower/update`,
    method: 'post',
    data,
  })
}

// 回显
export function getArtificial(data) {
  const query = R.keys(data)
  let str = '?'
  R.forEach((ele: any) => {
    str += `${ele}=${data[ele]}&`
  })(query)
  return request({
    url: `/decorationManpower/getContentById${str}`,
    method: 'get',
  })
}

// 人工-下拉枚举
export const getManPowerEnum = () => {
  return request({
    url: `/decorationManpower/searchCondition`,
    method: 'get',
  })
}

// 人工 启用&禁用
export const setManpowerEnabled = (params) => {
  return request({
    url: `/decorationManpower/lockState`,
    method: 'get',
    params,
  })
}
// ------------物料-人工 END-------------------------------

/**
 * @描述 套餐配置
 */
// 新增校验
export function addVerify(data) {
  return request({
    url: `decorationSetmealMain/addVerify${getRequest(data)}`,
    method: 'get',
  })
}
// 新增列表
export function editList(data) {
  return request({
    url: `/decorationSetmealMain/editList${getRequest(data)}`,
    method: 'get',
  })
}

// 新增操作
export function addDecorationSetmealDetail(data) {
  return request({
    url: `/decorationSetmealMain/addDecorationSetmealDetail`,
    method: 'post',
    data,
  })
}
// 删除
export function delDecorationSetmealDetail(data) {
  return request({
    url: `/decorationSetmealMain/delete${getRequest(data)}`,
    method: 'get',
  })
}
// 提交
export function submitSave(data) {
  return request({
    url: `/decorationSetmealMain/submitSave${getRequest(data)}`,
    method: 'get',
  })
}
// 关闭
export function closeSave(data) {
  return request({
    url: `/decorationSetmealMain/closeSave${getRequest(data)}`,
    method: 'get',
  })
}
// 查看详情(回显)
export function getContentByMainId(data) {
  return request({
    url: `/decorationSetmealMain/getContentByMainId${getRequest(data)}`,
    method: 'get',
  })
}
// 查询工程总监
export function getUserJobRoles(data) {
  return request({
    url: `/decorationSetmealMain/getUserJobRoles${getRequest(data)}`,
    method: 'get',
  })
}

// 审核列表
export function auditList(data) {
  return request({
    url: `/decorationSetmealMain/auditList${getRequest(data)}`,
    method: 'get',
  })
}

// 审核操作
export function auditSave(data) {
  return request({
    url: `/decorationSetmealMain/auditSave${getRequest(data)}`,
    method: 'get',
  })
}
// ------------套餐配置 END-------------------------------

/**
 * @描述 工程预算清单 (闪卖列表 限时交易)
 */

// 工程清单查询或初始化新增数据
export function projectBudgetingGetContentByCode(data) {
  return request({
    url: `/decorationProjectBudgeting/getContentByCode${getRequest(data)}`,
    method: 'get',
  })
}

// 审核操作
export function projectBudgetingAuditSave(data) {
  return request({
    url: `/decorationProjectBudgeting/auditSave${getRequest(data)}`,
    method: 'get',
  })
}

// 查询工程总监、文员、限时闪卖总监下拉list
export function projectBudgetingGetUserJobRoles() {
  return request({
    url: `/decorationProjectBudgeting/getUserJobRoles`,
    method: 'get',
  })
}

// 获取页面字典下拉列表数据
export function projectBudgetingSearchCondition() {
  return request({
    url: `/decorationProjectBudgeting/searchCondition`,
    method: 'get',
  })
}
// 提交操作
export function projectBudgetingAddOrEdit(data) {
  return request({
    url: `/decorationProjectBudgeting/addOrEdit`,
    method: 'post',
    data,
  })
}
// 装修设计图是否审核通过
// 使用场景：点击‘工程清单’、‘主材预算单’、‘轻辅人工预算单’导航时跳转页面前。
// 返回值：data返回true可以进入此页面；data返回false时不可进入页面，并弹出提示语‘请先上次装修设计图并审核通过后方可进入此页面。’。
export function projectBudgetingQueryPhoto(data) {
  return request({
    url: `/decorationProjectBudgeting/queryPhoto${getRequest(data)}`,
    method: 'get',
  })
}
// ------------工程预算清单 END-------------------------------
/**
 * @desc 人员清单
 */

// 查看人员清单
// 返回值：onWorkerList为已选择的施工人员集合；onClerkList为已选择的文职人员集合；outerWorkerList为待选择的施工人员集合；outerClerkList为待选择的施工人员集合。
export function projectPeopleGetDetails(data) {
  return request({
    url: `/decorationProjectPeople/getDetails${getRequest(data)}`,
    method: 'get',
  })
}
// 提交操作
export function projectPeopleAddOrEdit(data, query = {}) {
  return request({
    url: `/decorationProjectPeople/addOrEdit${getRequest(query)}`,
    method: 'post',
    data,
  })
}
// ------------人员清单 END-------------------------------

/**
 * @desc 主材预算单
 */
// 列表(全量不分页)、按钮状态、审核状态查询
export function mainBudgetingGetPresentData(data) {
  return request({
    url: `/decorationMainBudgeting/getPresentData${getRequest(data)}`,
    method: 'get',
  })
}
// 物料库主材两级下拉
export function mainBudgetingGetMaterialsSelect() {
  return request({
    url: `/decorationMainBudgeting/getMaterialsSelect`,
    method: 'get',
  })
}
// 获取功能区域下拉数据
export function mainBudgetingSearchCondition() {
  return request({
    url: `/decorationMainBudgeting/searchCondition`,
    method: 'get',
  })
}

// 第四级数据列表查询
export function mainBudgetingGetDetailList(data) {
  return request({
    url: `/decorationMainBudgeting/getDetailList`,
    method: 'post',
    data,
  })
}
// 保存主材预算
export function mainBudgetingAddMaterials(data) {
  return request({
    url: `/decorationMainBudgeting/addMaterials`,
    method: 'post',
    data,
  })
}

// 操作(提交、通过、驳回、反审核、整单作废)
export function mainBudgetingAuditOperation(query) {
  return request({
    url: `/decorationMainBudgeting/auditOperation${getRequest(query)}`,
    method: 'get',
  })
}
// 查询预算员和行政经理
export function mainBudgetingGetUserJobRoles(query) {
  return request({
    url: `/decorationMainBudgeting/getUserJobRoles${getRequest(query)}`,
    method: 'get',
  })
}

// 装修 获取供应商列表
export const getMaterialSupplier = (params) => {
  return request({
    url: `/decorationMaterialsSupplier/list`,
    method: 'get',
    params,
  })
}

// 设置供应商是否启用
export const setSupplierEnabled = (params) => {
  return request({
    url: `/decorationMaterialsSupplier/lockState`,
    method: 'get',
    params,
  })
}

// 供应商-获取银行下拉 todo 共用银行接口
// export const supplierBankEnum = () => {
//   return request({
//     url: `/decorationMaterialsSupplier/getBanks`,
//     method: 'get',
//   })
// }

// 供应商-新增
export const addMaterialSupplier = (data) => {
  return request({
    url: `/decorationMaterialsSupplier/add`,
    method: 'post',
    data,
  })
}

// 供应商-修改
export const updateMaterialSupplier = (data) => {
  return request({
    url: `/decorationMaterialsSupplier/edit`,
    method: 'post',
    data,
  })
}

// 树形列表：装修-工种人工配置
export const getWorkerTree = () => {
  return request({
    url: `/decorationWorkConfiguration/getTreeList`,
    method: 'get',
  })
}

// 人工费用列表：装修-工种人工配置
export const workerConfigurationList = (params) => {
  return request({
    url: `/decorationWorkConfiguration/getDetailList`,
    method: 'get',
    params,
  })
}

// 新增：装修-工种人工配置-工种树
export const addWorkerTree = (data) => {
  return request({
    url: `/decorationWorkConfiguration/addTree`,
    method: 'post',
    data,
  })
}

// 修改：装修-工种人工配置-工种树
export const editWorkerTree = (data) => {
  return request({
    url: `/decorationWorkConfiguration/editTree`,
    method: 'post',
    data,
  })
}

// 新增：装修-工种人工配置-人工费用栏目
export const saveWorkerCost = (data) => {
  return request({
    url: `/decorationWorkConfiguration/addDetail`,
    method: 'post',
    data,
  })
}

// 修改：装修-工种人工配置-人工费用栏目
export const updateWorkerCost = (data) => {
  return request({
    url: `/decorationWorkConfiguration/editDetail`,
    method: 'post',
    data,
  })
}
// 修改：装修-工种人工配置-修改回显
export const decorationWorkConfigurationGetEditDetailById = (data) => {
  return request({
    url: `decorationWorkConfiguration/getEditDetailById`,
    method: 'get',
    params: data,
  })
}

// 列表：轻辅人工预算单-列表
export const lightBudgetList = (params) => {
  return request({
    url: `/decorationOtherBudgeting/getPresentData`,
    method: 'get',
    params,
  })
}

// 修改查询列表: 轻辅人工预算单-修改预算单信息
export const getUpdateLightBudget = (params) => {
  return request({
    url: `/decorationOtherBudgeting/getPresentDataByUpdate`,
    method: 'get',
    params,
  })
}

// 前置功能-->工程装修单据 列表页
export const decorationProjectBudgetingDecorationPage = (data) => {
  return request({
    url: `/decorationProjectBudgeting/decorationPage`,
    method: 'post',
    data,
  })
}

// 前置功能-->设计图上传 列表
export const decorationBlueprintGetPresentData = (params) => {
  return request({
    url: `/decorationBlueprint/getPresentData`,
    method: 'get',
    params,
  })
}

// 前置功能-->设计图上传 上传
export const decorationBlueprintAddBlueprint = (data) => {
  return request({
    url: `/decorationBlueprint/addBlueprint`,
    method: 'post',
    data,
  })
}

// 前置功能-->设计图上传 提交
export const decorationBlueprintSubmitById = (params) => {
  return request({
    url: `/decorationBlueprint/submitById`,
    method: 'get',
    params,
  })
}

// 前置功能-->设计图上传 保存/修改
export const decorationBlueprintAddOrupdateBlueprint = (data) => {
  return request({
    url: `/decorationBlueprint/addOrupdateBlueprint`,
    method: 'post',
    data,
  })
}
// 前置功能-->设计图上传 整单作废
export const decorationBlueprintDelete = (params) => {
  return request({
    url: `/decorationBlueprint/delete`,
    method: 'get',
    params,
  })
}
// 前置功能-->设计图上传 审核
export const decorationBlueprintAudit = (params) => {
  return request({
    url: `/decorationBlueprint/audit`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 1.新增时先获取工种和工种性质(未选的)
export const decorationProjectConfigurationGetNatureList = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getNatureList`,
    method: 'get',
    params,
  })
}
// 工种工程人工配置 2.新增第二页面根据工种和性质查询人工费栏目集合
export const decorationProjectConfigurationGetWorkDetailList = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getWorkDetailList`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 3.新增(外层)
export const decorationProjectConfigurationAddWorkDetailByOuter = (data) => {
  return request({
    url: `/decorationProjectConfiguration/addWorkDetailByOuter`,
    method: 'post',
    data,
  })
}

// 工种工程人工配置 4.单据查询（只返回有效单据并且唯一）
export const decorationProjectConfigurationGetVerifyData = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getVerifyData`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 5.新增(内层)
export const decorationProjectConfigurationAddWorkDetailByWithin = (data) => {
  return request({
    url: `/decorationProjectConfiguration/addWorkDetailByWithin`,
    method: 'post',
    data,
  })
}

// 工种工程人工配置 6.修改前先获取修改工种性质集合,并且获取按钮状态
export const decorationProjectConfigurationGetEditWorkList = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getEditWorkList`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 7.删除工种，并且删除其明细
export const decorationProjectConfigurationDeleteWorkById = (params) => {
  return request({
    url: `/decorationProjectConfiguration/deleteWorkById`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 8.修改反显，查询最新后台管理工种人工配置，并勾选已保存的（已保存的如果已被修改则不显示）
export const decorationProjectConfigurationGetEditWorkDetailList = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getEditWorkDetailList`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 9.修改
export const decorationProjectConfigurationEditByWork = (data) => {
  return request({
    url: `/decorationProjectConfiguration/editByWork`,
    method: 'post',
    data,
  })
}

// 工种工程人工配置 10.整单删除
export const decorationProjectConfigurationDeleteById = (params) => {
  return request({
    url: `/decorationProjectConfiguration/deleteById`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 11.提交前获取行政经理集合
export const decorationProjectConfigurationGetAdministrationList = (params) => {
  return request({
    url: `/decorationProjectConfiguration/getAdministrationList`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 12.提交操作
export const decorationProjectConfigurationSubmitById = (params) => {
  return request({
    url: `/decorationProjectConfiguration/submitById`,
    method: 'get',
    params,
  })
}

// 工种工程人工配置 13.审核操作
export const decorationProjectConfigurationAudit = (params) => {
  return request({
    url: `/decorationProjectConfiguration/audit`,
    method: 'get',
    params,
  })
}

/**
 * 主材提料单
 */

// 主材提料单 1.提料单列表
export const mainCarryList = (params) => {
  return request({
    url: `/mainCarry/list`,
    method: 'get',
    params,
  })
}

// 主材提料单 2.提料单添加的选择列表
export const mainCarryAddEcho = (data) => {
  return request({
    url: `/mainCarry/addEcho`,
    method: 'post',
    data,
  })
}

// 主材提料单 3.添加品项的选择列表
export const mainCarryAddGoodsList = (data) => {
  return request({
    url: `/mainCarry/addGoodsList`,
    method: 'post',
    data,
  })
}
// 主材提料单 4.新增
export const mainCarrySaveMainCarry = (data) => {
  return request({
    url: `mainCarry/saveMainCarry`,
    method: 'post',
    data,
  })
}
// 主材提料单 5.修改的回显
export const mainCarryEditMainCarryEcho = (params) => {
  return request({
    url: `/mainCarry/editMainCarryEcho`,
    method: 'get',
    params,
  })
}

// 主材提料单 6.修改保存
export const mainCarryEditMainCarry = (data) => {
  return request({
    url: `/mainCarry/editMainCarry`,
    method: 'post',
    data,
  })
}

// 主材提料单 7.提交
export const mainCarrySubmit = (data) => {
  return request({
    url: `/mainCarry/submit`,
    method: 'post',
    data,
  })
}

// 主材提料单 8.文员枚举
export const mainCarryClerkList = (params) => {
  return request({
    url: `/mainCarry/clerkList`,
    method: 'get',
    params,
  })
}

// 主材提料单 9.查询行政经理选择列表 文员审核前去查询
export const mainCarryManagerList = (params) => {
  return request({
    url: `/mainCarry/managerList`,
    method: 'get',
    params,
  })
}

// 主材提料单 10 审核
export const mainCarryClerkAudit = (data) => {
  return request({
    url: `/mainCarry/clerkAudit`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅人工预算单-获取工种和运费项下拉数据
export const lightSearchCondition = (params) => {
  return request({
    url: `/decorationOtherBudgeting/searchCondition`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅人工预算单-四级列表查询
export const lightDetailList = (data) => {
  return request({
    url: `/decorationOtherBudgeting/getDetailList`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅人工预算单-物料库辅材两级下拉
export const lightCascaderMaterialList = () => {
  return request({
    url: `/decorationOtherBudgeting/getMaterialsSelect`,
    method: 'get',
  })
}

// 装修-轻辅-轻辅人工预算单-新增预算单
export const lightWorkerBudgetSave = (data) => {
  return request({
    url: `/decorationOtherBudgeting/addMaterials`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅人工预算单-获取文职审核列表
export const lightClerkUsers = (params) => {
  return request({
    url: `/decorationOtherBudgeting/getClerkUsers`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅人工预算单-工程经理集合和行政经理集合
export const lightUserJobRoles = () => {
  return request({
    url: `/decorationOtherBudgeting/getUserJobRoles`,
    method: 'get',
  })
}

// 装修-轻辅-轻辅人工预算单-提交预算
export const lightSubmitOperationBudget = (params) => {
  return request({
    url: `/decorationOtherBudgeting/submitOperation`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅人工预算单-文员审核
export const lightPassBudgetByClerk = (params) => {
  return request({
    url: `/decorationOtherBudgeting/clerkAuditOperation`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅人工预算单-工程经理审核
export const lightPassBudgetByProjectManager = (data) => {
  return request({
    url: `/decorationOtherBudgeting/projectManagerAuditOperation`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅人工预算单-工程经理审核明细
export const lightProjectManagerRejectList = (params) => {
  return request({
    url: `/decorationOtherBudgeting/getProjectManagerAuditContent`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅人工预算单-行政经理审核
export const lightPassBudgetByAdminManager = (params) => {
  return request({
    url: `/decorationOtherBudgeting/adminManagerAuditOperation`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅预付款单-列表
export const lightBeforePaymentList = (params) => {
  return request({
    url: `/decorationOtherPrepay/getSupplierByList`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅预付款单-选择供应商-物料(新增操作 tabs)
export const lightBeforeSuppliersList = (params) => {
  return request({
    url: `/decorationOtherPrepay/getSupplierByCarry`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅预付款单-新增
export const lightBeforePaymentSave = (data) => {
  return request({
    url: `/decorationOtherPrepay/adddecorationOtherPrepay`,
    method: 'post',
    data,
  })
}

// // 装修-轻辅-轻辅预付款单-更改状态
export const lightBeforeChangeStatus = (params) => {
  return request({
    url: `/decorationOtherPrepay/checkByUsername`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅预付款单-获取行政经理
export const lightBeforeUserJonRoles = () => {
  return request({
    url: `/decorationOtherPrepay/getOtherPrepayJobUser`,
    method: 'get',
  })
}

// 装修-轻辅-轻辅预付款单-提交预付款单
export const lightBeforeSubmitPayment = (params) => {
  return request({
    url: `/decorationOtherPrepay/submitByUsername`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅预付款单-出纳收首付款
export const lightBeforePaymentPay = (params) => {
  return request({
    url: `/decorationOtherPrepay/tellerPayment`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅收料单-列表
export const lightReceiptList = (params) => {
  return request({
    url: `/decorationOtherReceiving/showReceiving`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅收料单-获取收料单列表
export const lightReceiptDetailList = (params) => {
  return request({
    url: `/decorationOtherReceiving/queryOtherMaterials`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅收料单-提交操作选择审核人（工程部文员）
export const lightReceiptClerkJonRoles = (params) => {
  return request({
    url: `/decorationOtherReceiving/getClerk`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅收料单-新增和修改
export const lightReceiptSave = (data) => {
  return request({
    url: `/decorationOtherReceiving/saveOtherReceiv`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅收料单-what?(提交操作、修改回显数据、作废操作)
export const lightReceiptSupplierOperate = (data) => {
  return request({
    url: `/decorationOtherReceiving/supplierButtonState`,
    method: 'post',
    data,
  })
}

// 装修-轻辅-轻辅收料单-what?(审核操作、驳回操作、反审核操作)
export const lightReceiptChangeSystemStatus = (data) => {
  return request({
    url: `/decorationOtherReceiving/examineState`,
    method: 'post',
    data,
  })
}

// 装修-运输费付款单-列表
export const lightFreightPaymentList = (data) => {
  return request({
    url: `/decorationOtherFreightPayment/getPageByDeal`,
    method: 'post',
    data,
  })
}

// 装修-运输费付款单-新增Tab数据
export const lightFreightDetailList = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/getAddList`,
    method: 'get',
    params,
  })
}

// 装修-运输费付款单-新增
export const lightFreightPaymentSave = (data) => {
  return request({
    url: `/decorationOtherFreightPayment/addByVo`,
    method: 'post',
    data,
  })
}

// 装修-运输费付款单-修改
export const lightFreightPaymentUpdate = (data) => {
  return request({
    url: `/decorationOtherFreightPayment/editByDofpEditListVO`,
    method: 'post',
    data,
  })
}

// 装修-运输费付款单-提交
export const lightFreightPaymentSubmit = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/submitByFreightId`,
    method: 'get',
    params,
  })
}

// 装修-运输费付款单-审核、驳回、反审核
export const lightFreightChangeStatus = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/checkById`,
    method: 'get',
    params,
  })
}

// 装修-运输费付款单-整张作废
export const lightFreightPaymentDelete = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/deleteByFreightId`,
    method: 'get',
    params,
  })
}

// 装修-运输费付款单-根据id查询运输费付款单详情
export const lightFreightDetailById = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/getEditVos`,
    method: 'get',
    params,
  })
}

// 装修-运输费付款单-根据id查询运输费付款单详情
export const lightFreightPaymentPay = (params) => {
  return request({
    url: `/decorationOtherFreightPayment/paymentById`,
    method: 'get',
    params,
  })
}

// 装修-轻辅退料单-列表
export const lightRefundBudgetList = (params) => {
  return request({
    url: `/decorationOtherRetreat/retreatShow`,
    method: 'get',
    params,
  })
}

// 装修-轻辅退料单-获取供应商
export const lightRefundSuppliers = (params) => {
  return request({
    url: `/decorationOtherRetreat/getSupplier`,
    method: 'get',
    params,
  })
}

// 装修-轻辅退料单-根据供应商查询退料单信息
export const lightRefundDetailList = (data) => {
  return request({
    url: `/decorationOtherRetreat/queryMaterialReceived`,
    method: 'post',
    data,
  })
}

// 装修-轻辅退料单-保存
export const lightRefundBudgetSave = (data) => {
  return request({
    url: `/decorationOtherRetreat/saveRetreat`,
    method: 'post',
    data,
  })
}

// 装修-轻辅退料单-提交,修改,作废,审核通过,驳回,反审核
export const lightRefundChangeStatus = (data) => {
  return request({
    url: `/decorationOtherRetreat/permissionControl`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材收料单- 1.查询列表
export const mainReceivingList = (params) => {
  return request({
    url: `/mainReceiving/list`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材收料单-  2查询该合同的供应商
export const mainReceivingGetSuppliers = (params) => {
  return request({
    url: `/mainReceiving/getSuppliers`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材收料单-  3根据供应供应商 查询可提料明细
export const mainReceivingQueryMat = (data) => {
  return request({
    url: `/mainReceiving/queryMat`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材收料单-  4 保存收料单
export const mainReceivingSaveRec = (data) => {
  return request({
    url: `/mainReceiving/saveRec`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材收料单-  5 修改回显
export const mainReceivingEditEcho = (params) => {
  return request({
    url: `/mainReceiving/editEcho`,
    method: 'get',
    params,
  })
}
// 装修-主材-主材收料单-  6 修改保存
export const mainReceivingEditRec = (data) => {
  return request({
    url: `/mainReceiving/editRec`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材收料单- 8 审核等操作 	操作：1提交，2审核，3作废，4驳回，5反审核
export const mainReceivingAudit = (data) => {
  return request({
    url: `/mainReceiving/audit`,
    method: 'post',
    data,
  })
}

/** 主材预付款单 */

// 装修-主材-主材预付款单 1. 列表页（带新增按钮权限）
export const decorationMainPrepayGetSupplierByList = (params) => {
  return request({
    url: `/decorationMainPrepay/getSupplierByList`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材预付款单 2. 新增弹出框tab页数据
export const decorationMainPrepayGetSupplierByCarry = (params) => {
  return request({
    url: `/decorationMainPrepay/getSupplierByCarry`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材预付款单 3. 行政经理集合
export const decorationMainPrepayGetMainPrepayJobUser = () => {
  return request({
    url: `/decorationMainPrepay/getMainPrepayJobUser`,
    method: 'get',
  })
}

// 装修-主材-主材预付款单 4. 保存
export const decorationMainPrepayAddDecorationMainPrepay = (data) => {
  return request({
    url: `/decorationMainPrepay/addDecorationMainPrepay`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材预付款单 5. 整单删除
export const decorationMainPrepayDeleteByUsername = (params) => {
  return request({
    url: `/decorationMainPrepay/deleteByUsername`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材预付款单 6. 提交
export const decorationMainPrepaySubmitByUsername = (params) => {
  return request({
    url: `/decorationMainPrepay/submitByUsername`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材预付款单 7. 审核、驳回、反审核
export const decorationMainPrepayCheckByUsername = (params) => {
  return request({
    url: `/decorationMainPrepay/checkByUsername`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材预付款单 8. 出纳付款
export const decorationMainPrepayTellerPayment = (params) => {
  return request({
    url: `/decorationMainPrepay/tellerPayment`,
    method: 'get',
    params,
  })
}

/** 主材结算单 */

// 装修-主材-主材结算单 1. 供应商 新增结算单 查询收料明细
export const mainAccountsGetRecDetails = (data) => {
  return request({
    url: `/mainAccounts/getRecDetails`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材结算单 2. 列表
export const mainAccountsList = (params) => {
  return request({
    url: `/mainAccounts/list`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材结算单 3. 保存
export const mainAccountsSave = (data) => {
  return request({
    url: `/mainAccounts/save`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材退料单-供应商列表
export const mainRefundSuppliers = (params) => {
  return request({
    url: `/mainReturn/getSuppliers`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材退料单-跟进供应商查询物料信息
export const mainRefundDetailList = (data) => {
  return request({
    url: `/mainReturn/getAddEcho`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材退料单-新增
export const mainRefundBudgetSave = (data) => {
  return request({
    url: `/mainReturn/save`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材结算单 4. 修改前的回显
export const mainAccountsGetEditEcho = (params) => {
  return request({
    url: `/mainAccounts/editEcho`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材退料单-列表
export const mainRefundBudgetList = (params) => {
  return request({
    url: `/mainReturn/list`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材结算单 5. 修改保存
export const mainAccountsEdit = (data) => {
  return request({
    url: `/mainAccounts/edit`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材退料单-更改状态
export const mainRefundChangeStatus = (data) => {
  return request({
    url: `/mainReturn/audit`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材结算单 6. 作废
export const mainAccountsCancel = (params) => {
  return request({
    url: `/mainAccounts/cancel`,
    method: 'put',
    params,
  })
}
// 装修-主材-主材结算单 7. 提交
export const mainAccountsSubmit = (params) => {
  return request({
    url: `/mainAccounts/submit`,
    method: 'put',
    params,
  })
}

// 装修-主材-主材退料单-根据退料单id查询退料单信息
export const mainRefundUpdateBudget = (params) => {
  return request({
    url: `/mainReturn/editEcho`,
    method: 'get',
    params,
  })
}

/** 主材物料付款单*/
// 装修-主材-主材付款单 1.新增结算单的查询
export const mainPaymentGetAccounts = (params) => {
  return request({
    url: `/mainPayment/getAccounts`,
    method: 'get',
    params,
  })
}
// 装修-主材-主材付款单 2.列表
export const mainPaymentList = (params) => {
  return request({
    url: `/mainPayment/list`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材退料单-更新
export const mainRefundBudgetUpdate = (data) => {
  return request({
    url: `/mainReturn/edit`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材付款单 3.新增保存
export const mainPaymentSave = (data) => {
  return request({
    url: `/mainPayment/save`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材付款单 4.提交-审核
export const mainPaymentOperation = (data) => {
  return request({
    url: `/mainPayment/operation`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材付款单 5.作废
export const mainPaymentCancel = (params) => {
  return request({
    url: `/mainPayment/cancel`,
    method: 'put',
    params,
  })
}
// 装修-主材-主材付款单 6.付款
export const mainPaymentPayment = (data) => {
  return request({
    url: `/mainPayment/payment`,
    method: 'post',
    data,
  })
}

// 装修-主材-主材退料单-主材文员列表
export const mainRefundUserJobRoles = (params) => {
  return request({
    url: `/mainReturn/getClerk`,
    method: 'get',
    params,
  })
}
/** 轻辅提料单 */

// 装修-轻辅-轻辅提料单 1.获取新增提料列表
export const decorationOtherGetBudgetingDetail = (params) => {
  return request({
    url: `/decorationOther/getBudgetingDetail`,
    method: 'get',
    params,
  })
}
// 装修-轻辅-轻辅提料单 2.新增品相列表
export const decorationOtherNewItem = (params) => {
  return request({
    url: `/decorationOther/newItem`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅提料单 3.新增保存
export const decorationOtherDetermine = (data) => {
  return request({
    url: `/decorationOther/determine`,
    method: 'post',
    data,
  })
}
// 装修-轻辅-轻辅提料单 4.列表
export const decorationOtherQueryOther = (params) => {
  return request({
    url: `/decorationOther/queryOther`,
    method: 'get',
    params,
  })
}
// 装修-轻辅-轻辅提料单 5. 1提交 2修改 3作废
export const decorationOtherSubMitOther = (data) => {
  return request({
    url: `/decorationOther/subMitOther`,
    method: 'post',
    data,
  })
}
// 装修-轻辅-轻辅提料单 6. 审核 驳回
export const decorationOtherAuditAuthority = (data) => {
  return request({
    url: `/decorationOther/auditAuthority`,
    method: 'post',
    data,
  })
}

/** 轻辅收料单 */
// 装修-轻辅-轻辅收料单 1. 获取文员
export const decorationOtherReceivingGetClerk = (params) => {
  return request({
    url: `/decorationOtherReceiving/getClerk`,
    method: 'get',
    params,
  })
}

/** 主材退料收款单 */
// 装修-主材-主材退料收款单 1. 列表
export const returnPaymentList = (params) => {
  return request({
    url: `/returnPayment/list`,
    method: 'get',
    params,
  })
}

// 装修-主材-主材退料收款单 2. 新增 （查询退料单(先)）
export const returnPaymentGetReturnInfo = (params) => {
  return request({
    url: `/returnPayment/getReturnInfo`,
    method: 'get',
    params,
  })
}
// 装修-主材-主材退料收款单 3. 新增保存
export const returnPaymentSave = (data) => {
  return request({
    url: `/returnPayment/save`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材退料收款单 4. 提交审核等状态操作
export const returnPaymentChangeStatus = (data) => {
  return request({
    url: `/returnPayment/changeStatus`,
    method: 'post',
    data,
  })
}
// 装修-主材-主材退料收款单 5. 收款
export const returnPaymentMakePayment = (data) => {
  return request({
    url: `/returnPayment/makePayment`,
    method: 'post',
    data,
  })
}
/** 用工单 */

// 装修-人工-用工单 1.点击新增按钮后第一步查询验收单
export const decorationWorkuseSingleGetAddOneListByVo = (params) => {
  return request({
    url: `/decorationWorkuseSingle/getAddOneListByVo`,
    method: 'get',
    params,
  })
}
// 装修-人工-用工单 2.点击新增按钮后第二步返回选择项内容
export const decorationWorkuseSingleGetaddOrEditByVo = (data) => {
  return request({
    url: `/decorationWorkuseSingle/getaddOrEditByVo`,
    method: 'post',
    data,
  })
}

// 装修-人工-用工单 3.新增或修改
export const decorationWorkuseSingleAddOrEditByVo = (data) => {
  return request({
    url: `/decorationWorkuseSingle/addOrEditByVo`,
    method: 'post',
    data,
  })
}
// 装修-人工-用工单 4.添加费用
export const decorationWorkuseSingleAddCost = (data) => {
  return request({
    url: `/decorationWorkuseSingle/addCost`,
    method: 'post',
    data,
  })
}

// 装修-人工-用工单 5.列表、按钮权限分页列表
export const decorationWorkuseSingleGetDecorationWSPage = (data) => {
  return request({
    url: `/decorationWorkuseSingle/getDecorationWSPage`,
    method: 'post',
    data,
  })
}

// 装修-人工-用工单 6.点击修改查询反显内容
export const decorationWorkuseSingleGetEditListByVo = (params) => {
  return request({
    url: `/decorationWorkuseSingle/getEditListByVo`,
    method: 'get',
    params,
  })
}

// 装修-人工-用工单 7.提交
export const decorationWorkuseSingleSubmitByUsername = (params) => {
  return request({
    url: `/decorationWorkuseSingle/submitByUsername`,
    method: 'get',
    params,
  })
}

// 装修-人工-用工单 8. 审核：1-通过；2-驳回；3-反审核
export const decorationWorkuseSingleCheckById = (params) => {
  return request({
    url: `/decorationWorkuseSingle/checkById`,
    method: 'get',
    params,
  })
}

// 装修-人工-用工单 9. 整单删除
export const decorationWorkuseSingDeleteByUsername = (params) => {
  return request({
    url: `/decorationWorkuseSingle/deleteByUsername`,
    method: 'get',
    params,
  })
}

/** 轻辅结算单 */
// 装修-轻辅-轻辅结算单 1.新增获取收料列表
export const decorationOtherStatementGetStatementDetail = (params) => {
  return request({
    url: `/decorationOtherStatement/getStatementDetail`,
    method: 'get',
    params,
  })
}
// 装修-轻辅-轻辅结算单 2.新增
export const decorationOtherStatementSaveStatement = (data) => {
  return request({
    url: `/decorationOtherStatement/saveStatement`,
    method: 'post',
    data,
  })
}
// 装修-轻辅-轻辅结算单 2.list
export const decorationOtherStatementShowOtherStatement = (params) => {
  return request({
    url: `/decorationOtherStatement/showOtherStatement`,
    method: 'get',
    params,
  })
}
// 装修-轻辅-轻辅结算单 3.修改回显
export const decorationOtherStatementAddAndModifyShow = (data) => {
  return request({
    url: `/decorationOtherStatement/addAndModifyShow`,
    method: 'post',
    data,
  })
}
// 装修-轻辅-轻辅结算单 4.修改回显
export const decorationOtherStatementChoiceInfo = (data) => {
  return request({
    url: `/decorationOtherStatement/choiceInfo`,
    method: 'post',
    data,
  })
}

/** 轻辅物料付款单 */
// 装修-轻辅-轻辅物料付款单 1.获取结算单列表
export const decorationOtherPaymentGetPayToStatementDetail = (params) => {
  return request({
    url: `/decorationOtherPayment/getPayToStatementDetail`,
    method: 'get',
    params,
  })
}

// 装修-轻辅-轻辅物料付款单 2.保存结算单
export const decorationOtherPaymentSaveOtherPayment = (data) => {
  return request({
    url: `/decorationOtherPayment/saveOtherPayment`,
    method: 'post',
    data,
  })
}
// 装修-轻辅-轻辅物料付款单 3.列表
export const decorationOtherPaymentGetPaymentShow = (params) => {
  return request({
    url: `/decorationOtherPayment/getPaymentShow`,
    method: 'get',
    params,
  })
}
// 装修-轻辅-轻辅物料付款单 2.审核/付款/驳回/反审核/作废
export const decorationOtherPaymentExamineState = (data) => {
  return request({
    url: `/decorationOtherPayment/examineState`,
    method: 'post',
    data,
  })
}

/**
 * 轻辅退料收款单
 */

// 轻辅-轻辅退料收款单  1. 获取退料单列表
export const decorationOtherRetPaymentGetRetreat = (params) => {
  return request({
    url: `decorationOtherRetPayment/getRetreat`,
    method: 'get',
    params,
  })
}

// 轻辅-轻辅退料收款单  2. list
export const decorationOtherRetPaymentRetPaymentShow = (params) => {
  return request({
    url: `decorationOtherRetPayment/retPaymentShow`,
    method: 'get',
    params,
  })
}

// 轻辅-轻辅退料收款单  3. 保存
export const decorationOtherRetPaymentSaveRetPayment = (data) => {
  return request({
    url: `decorationOtherRetPayment/saveRetPayment`,
    method: 'post',
    data,
  })
}

// 轻辅-轻辅退料收款单  4.操作 0-提交1-审核驳回；2-审核通过 3-已废弃 4反审核 7一次性付款
export const decorationOtherRetPaymentCheckButtonBusiness = (data) => {
  return request({
    url: `decorationOtherRetPayment/checkButtonBusiness`,
    method: 'post',
    data,
  })
}

/**
 * 轻辅人工验收单
 */
// 轻辅-轻辅人工验收单  1. 选择工种（工程监理）
export const decorationAcceptanceReceipt = (params) => {
  return request({
    url: `decorationAcceptanceReceipt/listWorkConfig`,
    method: 'get',
    params,
  })
}
// 轻辅-轻辅人工验收单  2. 新增（监理）
export const decorationAcceptanceReceiptSave = (data) => {
  return request({
    url: `decorationAcceptanceReceipt/save`,
    method: 'post',
    data,
  })
}

// 轻辅-轻辅人工验收单  3. list
export const decorationAcceptanceReceiptList = (dealCode) => {
  return request({
    url: `decorationAcceptanceReceipt/list/${dealCode}`,
    method: 'get',
  })
}
// 轻辅-轻辅人工验收单  3. 提交（监理）
export const decorationAcceptanceReceiptSubmit = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/submit/${code}`,
    method: 'put',
  })
}
// 轻辅-轻辅人工验收单  4. 审核（行政经理）
export const decorationAcceptanceReceiptAudit = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/audit/${code}`,
    method: 'put',
  })
}
// 轻辅-轻辅人工验收单  5. 整单作废（工程监理）
export const decorationAcceptanceReceiptDelete = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/delete/${code}`,
    method: 'put',
  })
}

// 轻辅-轻辅人工验收单 7. 驳回
export const decorationAcceptanceReceiptUnAudit = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/unAudit/${code}`,
    method: 'put',
  })
}
// 轻辅-轻辅人工验收单 7. 反审核
export const decorationAcceptanceReceiptReject = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/reject/${code}`,
    method: 'put',
  })
}
// 轻辅-轻辅人工验收单 7. 获取-根据单据编号查找
export const decorationAcceptanceReceiptGet = (code) => {
  return request({
    url: `decorationAcceptanceReceipt/get/${code}`,
    method: 'get',
  })
}
// 轻辅-轻辅人工验收单 9. 修改
export const decorationAcceptanceReceiptUpdate = (data) => {
  return request({
    url: `decorationAcceptanceReceipt/update`,
    method: 'put',
    data,
  })
}

/**
 * 人工费付款单
 */
// 人工-人工费付款单 1. 用工单-选择
export const decorationOtherManpowerPaymentSelectWorkuseSingle = (params) => {
  return request({
    url: `decorationOtherManpowerPayment/selectWorkuseSingle`,
    method: 'get',
    params,
  })
}

// 人工-人工费付款单 2. list
export const decorationOtherManpowerPaymentList = (params) => {
  return request({
    url: `decorationOtherManpowerPayment/list`,
    method: 'get',
    params,
  })
}

// 人工-人工费付款单 3. 根据【用工单-选择】接口返回的id查询
export const decorationOtherManpowerPaymentGetOneByWorkuseSingleId = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/getOneByWorkuseSingleId/${id}`,
    method: 'get',
  })
}

// 人工-人工费付款单 4. 保存
export const decorationOtherManpowerPaymentSave = (data) => {
  return request({
    url: `decorationOtherManpowerPayment/save`,
    method: 'post',
    data,
  })
}

// 人工-人工费付款单 5. 文员提交
export const decorationOtherManpowerPaymentClerkPending = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/clerkPending/${id}`,
    method: 'put',
  })
}

// 人工-人工费付款单 6. 修改
export const decorationOtherManpowerPaymentUpdate = (data) => {
  return request({
    url: `decorationOtherManpowerPayment/update`,
    method: 'post',
    data,
  })
}
// 人工-人工费付款单 7. 文员整单作废
export const decorationOtherManpowerPaymentInvalid = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/invalid/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 8. 行政经理审核
export const decorationOtherManpowerPaymentManagerApproved = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/managerApproved/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 9. 行政经理驳回
export const decorationOtherManpowerPaymentManagerReject = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/managerReject/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 10. 行政经理反审核
export const decorationOtherManpowerPaymentManagerUnAudit = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/managerUnAudit/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 11. 财务审核
export const decorationOtherManpowerPaymentFinanceApproved = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/financeApproved/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 12. 财务驳回
export const decorationOtherManpowerPaymentFinanceReject = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/financeReject/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 13. 财务反审核
export const decorationOtherManpowerPaymentFinanceUnAudit = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/financeUnAudit/${id}`,
    method: 'put',
  })
}
// 人工-人工费付款单 14. 出纳付款
export const decorationOtherManpowerPaymentPaid = (params) => {
  return request({
    url: `decorationOtherManpowerPayment/paid`,
    method: 'post',
    params,
  })
}
// 人工-人工费付款单 15. 根据付款单Id查询
export const decorationOtherManpowerPaymentGetOneById = (id) => {
  return request({
    url: `decorationOtherManpowerPayment/getOneById/${id}`,
    method: 'get',
  })
}

/**
 * 工程预算决算差异表
 */
// 工程预算决算差异表 1. 预决算数据展示、按钮状态
export const decorationFinalAccountsGetListByDeal = (params) => {
  return request({
    url: `decorationFinalAccounts/getListByDeal`,
    method: 'get',
    params,
  })
}

// 工程预算决算差异表 2. 主材、轻辅预决算修改分析原因
export const decorationFinalAccountsEditMaterials = (data) => {
  return request({
    url: `decorationFinalAccounts/editMaterials`,
    method: 'post',
    data,
  })
}

// 工程预算决算差异表 3. 运费上楼费预决算修改分析原因
export const decorationFinalAccountsEditFreight = (data) => {
  return request({
    url: `decorationFinalAccounts/editFreight`,
    method: 'post',
    data,
  })
}

// 工程预算决算差异表 4. 人工预决算修改分析原因
export const decorationFinalAccountsEditArtificial = (data) => {
  return request({
    url: `decorationFinalAccounts/editArtificial`,
    method: 'post',
    data,
  })
}

// 工程预算决算差异表 5. 审核：0-驳回；1-通过
export const decorationFinalAccountsCheckById = (params) => {
  return request({
    url: `decorationFinalAccounts/checkById`,
    method: 'get',
    params,
  })
}

// 工程预算决算差异表 6.决算
export const decorationFinalAccountsAccounts = (params) => {
  return request({
    url: `decorationFinalAccounts/accounts`,
    method: 'get',
    params,
  })
}

// 工程预算决算差异表 7. 提交
export const decorationFinalAccountsSubmitById = (params) => {
  return request({
    url: `decorationFinalAccounts/submitById`,
    method: 'get',
    params,
  })
}

// 调拨单-调拨单列表
export const transferMaterialList = (params) => {
  return request({
    url: `/allocation/outList`,
    method: 'get',
    params,
  })
}

// 调拨单-新增获取收料信息
export const transferMaterialDetailList = (params) => {
  return request({
    url: `/allocation/getRecList`,
    method: 'get',
    params,
  })
}

// 调拨单-新增
export const transferMaterialSave = (data) => {
  return request({
    url: `/allocation/save`,
    method: 'post',
    data,
  })
}

// 调拨单-更新
export const transferMaterialUpdate = (data) => {
  return request({
    url: `/allocation/edit`,
    method: 'post',
    data,
  })
}

// 调拨单-根据id获取调拨单信息
export const transferUpdateDetailById = (params) => {
  return request({
    url: `/allocation/editEcho`,
    method: 'get',
    params,
  })
}

// 调拨单-更改调拨单状态
export const transferChangeStatus = (params) => {
  return request({
    url: `/allocation/outConfirm`,
    method: 'put',
    params,
  })
}

// 主材预算单 历史数据
export function decorationMainBudgetingGetHistoryShowPage(data) {
  return request({
    url: `/decorationMainBudgeting/getHistoryShowPage`,
    method: 'post',
    data,
  })
}
// 轻辅人工预算单 历史数据
export function decorationOtherBudgetingGetHistoryShowPage(data) {
  return request({
    url: `/decorationOtherBudgeting/getHistoryShowPage`,
    method: 'post',
    data,
  })
}

// 装修-物料管理-人工 质保金期初
export function decorationManpowerBeginningById(data) {
  return request({
    url: `/decorationManpower/beginningById`,
    method: 'post',
    data,
  })
}

// 装修-物料管理-人工 质保金支出
export function decorationManpowerExpenditureById(data) {
  return request({
    url: `/decorationManpower/expenditureById`,
    method: 'post',
    data,
  })
}

// 装修-物料管理-人工 质保金现金缴纳
export function decorationManpowerSurrenderById(data) {
  return request({
    url: `/decorationManpower/surrenderById`,
    method: 'post',
    data,
  })
}

// 装修-物料管理-人工 质保金详情
export function decorationManpowerGetBondListByManpowerId(data) {
  return request({
    url: `/decorationManpower/getBondListByManpowerId`,
    method: 'get',
    params: data,
  })
}

// 装修-公司信息-查询
export function getCompanyDetail() {
  return request({
    url: `/decorationCompany/queryCompany`,
    method: 'post',
  })
}

// 装修-公司信息-新增
export function addMaterialCompany(data) {
  return request({
    url: `/decorationCompany/addCompany`,
    method: 'post',
    data,
  })
}

// 装修-公司信息-修改
export function editMaterialCompany(data) {
  return request({
    url: `/decorationCompany/updateCompany`,
    method: 'put',
    data,
  })
}
