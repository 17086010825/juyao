// ==================== 进销存api ==================== //
// import * as R from 'ramda'
import { http } from '../utils/http'
const request = function (data: any) {
  return http.request(data.method, data.url, data)
}
// 入库单列表
export function getInStoreList(data) {
  return request({
    url: '/inventoryIn/listIn',
    method: 'post',
    data,
  })
}

// 入库付款单
export function getInStorePaymentList(data1) {
  return request({
    url: '/inventoryIns/pagePayDetail',
    method: 'post',
    data: { ...data1, checkStatus: 3 },
  })
}

// 入库单明细列表
export function getInStoreDetails(data) {
  return request({
    url: 'inventoryIns/pageDetail',
    method: 'post',
    data,
  })
}

// 查询入库编码
export function queryAddNumber(params = {}) {
  return request({
    url: '/inventoryIns/add',
    method: 'get',
    params,
  })
}

// 查询供应商字典
export function querySupplierDict(data = {}) {
  return request({
    url: 'inventorySuppliers/listData',
    method: 'post',
    data,
  })
}
// 查询采购方式
export function queryPdosInType(params = {}) {
  return request({
    url: '/dicData/one/pdos_in_type',
    method: 'get',
    params,
  })
}

// 保存入库信息
export function saveInStore(data) {
  return request({
    url: '/inventoryIns',
    method: 'post',
    data,
  })
}

// 更新入库信息
export const updateInStore = (data) => {
  return request({
    url: '/inventoryIns/' + `${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 删除入库信息
export const deleteInStore = (data) => {
  return request({
    url: `/inventoryIns/detail`,
    method: 'delete',
    data,
  })
}

// 根据入库单id删除明细
export const clearInStore = (id) => {
  return request({
    url: `/inventoryIn/deleteByInId/${id}`,
    method: 'delete',
  })
}

// 入库：导入excel
export const importPeriodExcelUrl = '/inventoryIn/importPeriodExcel'

// 出库：导入excel
export const importOutPeriodExcelUrl = '/inventoryOut/importPeriodExcel'

// 审核: 入库信息
export const approveInStore = (params) => {
  return request({
    url: `/inventoryIns/check/${params.id}/${params.version}`,
    method: 'put',
    params,
  })
}
// 最终审核: 入库信息
export const finalApproveInStore = (params) => {
  return request({
    url: `/inventoryIns/finalCheck/${params.id}/${params.version}`,
    method: 'put',
    params,
  })
}

// 作废： 入库信息
export const invalidInStore = (params) => {
  console.log(params)
  return request({
    url: `/inventoryIns/toVoid/${params.id}/${params.version}`,
    method: 'put',
  })
}

// 反审核： 入库信息
export const adverseInStore = (params) => {
  return request({
    url: `/inventoryIns/unCheck/${params.id}/${params.version}`,
    method: 'put',
    params,
  })
}

// 获取Excel模板
export function queryExcelUrl(params = {}) {
  return request({
    url: '/inventoryIn/downloadTemplate',
    method: 'get',
    params,
  })
}

// ==================== 入库 End==================== //

// ==================== 期初库存 Begin============== //
// 期初库存导入Excel
export const importBeginPeriodExcelUrl = '/inventoryPeriod/importPeriodExcel'

// 【查询】期初列表
export function listPeriod(data) {
  return request({
    url: '/inventoryPeriods/page',
    method: 'post',
    data,
  })
}

// // 【查询】根据期初列表查询具体明细列表
// export function periodDetails(data) {
//   return request({
//     url: '/inventoryPeriods/listPeriodDetail',
//     method: 'post',
//     data,
//   })
// }

// 【查询】根据物料代码查询物料名称和规格型号
export function fontGetMaterial(params) {
  return request({
    url: '/inventoryGoodss/queryByCode',
    method: 'get',
    params,
  })
}

// 根据仓库code查询物料信息[flag: 0所有, 1账存数量小于等于0的物料]
export const getGoodListByStoreId = (houseCode, flag = 0) => {
  return request({
    url: `/inventoryGoods/getGoods/${houseCode}/${flag}`,
    method: 'get',
  })
}

// [查询:new]根据物料代码查询物料信息(包含数量)
export function getGoodsByCode(params) {
  return request({
    url: `/inventoryImmediates/queryByGoodsCode/${params.goodsCode}`,
    method: 'get',
    params,
  })
}

// 【查询】查询仓库信息
export function requesStoreHouseType(data = {}) {
  return request({
    url: '/inventoryStorehouses/listData',
    method: 'post',
    data,
  })
}

// 【保存】保存期初库存
export function savePeriod(data) {
  return request({
    url: '/inventoryPeriods',
    method: 'post',
    data,
  })
}

// 【更新】启用期初
export const toEnableStatus = () => {
  return request({
    url: `/inventoryPeriods/enableStatus`,
    method: 'post',
  })
}

// 【查询】获取当前期间时间
export function requestPeriodDate(params) {
  return request({
    url: '/inventoryConfigs/config',
    method: 'get',
    params,
  })
}

// 【删除】期初库存信息
export const deleteBeginStore = (periodId) => {
  return request({
    url: `/inventoryPeriod/deletePeriodId/${periodId}`,
    method: 'delete',
  })
}

// 【更新】期初库存信息
export const updatePeriod = (data) => {
  return request({
    url: '/inventoryPeriod/updatePeriod',
    method: 'put',
    data,
  })
}

// ==================== 期初库存 End============== //

// 【查询】物料字典
export const getGoodsDict = () => {
  return request({
    url: '/inventoryGoods/listTree',
    method: 'get',
  })
}

// ==================== 即时库存 Begin============== //

// 【查询】入库序时薄列表
export const getBookList = (data = {}) => {
  return request({
    url: '/inventoryIns/page',
    method: 'post',
    data,
  })
}

// 【查询】及时库存列表
export const inventoryImmediateList = (data = {}) => {
  return request({
    url: '/inventoryImmediates/page',
    method: 'post',
    data,
  })
}

// export const

// ==================== 出库 Begin================= //

// 出库单：列表+明细列表
export function getOutStoreList(data) {
  return request({
    url: 'inventoryOuts/pageDetail',
    method: 'post',
    data,
  })
}

// 出库单：明细列表
export function getOutStoreDetails(data) {
  return request({
    url: '/inventoryOut/listOutDetail',
    method: 'post',
    data,
  })
}

// 根据出库单id删除明细
export const clearOutStore = (id) => {
  return request({
    url: `/inventoryOut/deleteByOutId/${id}`,
    method: 'delete',
  })
}

// 删除出库信息
export const deleteOutStore = (data: { id: string; version: unknown }[]) => {
  return request({
    url: `/inventoryOuts/detail`,
    method: 'delete',
    data: {
      data,
    },
  })
}

// 保存：出库信息
export function saveOutStore(data) {
  return request({
    url: '/inventoryOuts',
    method: 'post',
    data,
  })
}

// 更新：出库信息
export const updateOutStore = (data) => {
  return request({
    url: '/inventoryOuts/' + `${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 通过审核: 出库信息
export const approveOutStore = (data) => {
  return request({
    url: `/inventoryOuts/check/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 反审核： 出库信息
export const adverseOutStore = (data) => {
  return request({
    url: `/inventoryOuts/unCheck/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 作废： 出库信息
export const invalidOutStore = (data) => {
  return request({
    url: '/inventoryOuts/toVoid/' + `${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 查询出库编码
export function queryOutNumber(params = {}) {
  return request({
    url: '/inventoryOuts/add',
    method: 'get',
    params,
  })
}

// 出库单序时簿
export function outStoreDelivery(data) {
  return request({
    url: '/inventoryOuts/page',
    method: 'post',
    data,
  })
}

// ==================== 盘点 Begin================= //

// 【查询】盘点列表
export function getListScheme(data = {}) {
  return request({
    url: '/inventorySchemes/page',
    method: 'post',
    data,
  })
}

// 【查询】 方案名称dict
export function getSchemeDict() {
  return request({
    url: '/inventoryScheme/listSchemeName',
    method: 'get',
  })
}

// 【保存】新增方案
export function saveScheme(data = {}) {
  return request({
    url: '/inventorySchemes',
    method: 'post',
    data,
  })
}

// 【删除】方案
export function deleteScheme(id, version) {
  return request({
    url: `/inventorySchemes/${id}/${version}`,
    method: 'delete',
  })
}

// 【查询】盘点信息
export function getDetailsByShemeId(params) {
  return request({
    url: `/inventorySchemes/${params.id}`,
    method: 'get',
    params,
  })
}

// 开启盘点
export function makeSchemeEnable(id, v) {
  return request({
    url: `/inventorySchemes/makeEnable/${id}/${v}`,
    method: 'get',
  })
}

// 结束盘点
export function makeSchemeEnd(params) {
  return request({
    url: `/inventorySchemes/endMake/${params.schemeId}`,
    method: 'put',
    params,
  })
}

// 【删除】 物料盘点表移除物料
export function deleteGoodsFromScheme(id) {
  return request({
    url: `/inventoryScheme/deleteDetail/${id}`,
    method: 'delete',
  })
}

// // 【保存】物料盘点表编制
// export function createMake(params) {
//   return request({
//     url: '/inventoryMake/createMake',
//     method: 'put',
//     params
//   })
// }

// 【保存】物料盘点表编制
export function createMake(data) {
  return request({
    url: `/inventorySchemes/organization/${data.schemeId}`,
    method: 'put',
    params: data,
  })
}

// 【保存】物料盘点表
export function saveMake(data, id, v) {
  return request({
    url: `/inventorySchemes/${id}/${v}`,
    method: 'put',
    data,
  })
}

// 物料盘点表追加物料
export const addSchemeGoods = (data) => {
  return request({
    url: `/inventoryScheme/addGoodsToSchemeDetail`,
    method: 'put',
    data,
  })
}

// 【查询】盘点信息
export function getListBySchemeId(params = {}) {
  return request({
    url: '/inventoryScheme/queryBySchemeId',
    method: 'get',
    params,
  })
}

// 盈盈&&盈亏&&盈平-列表
export function getInventoryMakeList(data) {
  return request({
    url: `/inventoryMakes/page`,
    method: 'post',
    data,
  })
}

// 盈盈&&盈亏&&盈平-列表明细
export function getInventoryMakeDetails(data) {
  return request({
    url: `/inventoryMakeDetail/list`,
    method: 'post',
    data,
  })
}

// 审核-盘点报告（盈盈、盈亏、盈平）
export const approveMakeScheme = (data) => {
  return request({
    url: `/inventoryMakes/check/${data.id}/${data.version}`,
    method: 'put',
  })
}

// 反审核-盘点报告（盈盈、盈亏、盈平）
export const adverseMakeScheme = (data) => {
  return request({
    url: `/inventoryMake/unAudit`,
    method: 'put',
    params: data,
  })
}

// 【查询】存货收货核算
export function doAccounts(params = {}) {
  return request({
    url: '/inventoryStocks/doAccounts',
    method: 'get',
    params,
  })
}

// 【更新】结账
export function settleAccounts() {
  return request({
    url: '/inventoryStocks/checkOut',
    method: 'get',
  })
}

// 获取物料组下拉信息
export function getGoodsGroup(params) {
  return request({
    url: '/inventoryGoodss/queryGoodsGroup',
    method: 'get',
    params,
  })
}

// 收发存汇总表
export function getStockSummaryList(data) {
  return request({
    url: '/inventoryStock/listStock',
    method: 'post',
    data,
  })
}

// 收发存汇总表-查询期间
export const getStockDuration = (data) => {
  return request({
    url: `/inventoryConfigs/listData`,
    method: 'get',
    data,
  })
}

// 收发存汇总表-查询明细
export const getStockSummaryDetail = (data) => {
  return request({
    url: `/inventoryStocks/listSummaryDetail`,
    method: 'post',
    data,
  })
}

// 收发存明细表
export function getStockDetailList(data) {
  return request({
    url: '/inventoryStock/listStockDetail',
    method: 'post',
    data,
  })
}

// 盘点流程审核
export function getInventoryFlowList(data) {
  return request({
    url: '/inventoryFlow/list',
    method: 'get',
    params: data,
  })
}

// 下载期初Excel模板
export const downloadBegTemplate = () => {
  return request({
    url: '/inventoryConfig/downloadTemplateExcel',
    method: 'get',
    responseType: 'blob',
  })
}

// 获取物料列表（无分页）
export function getGoodsList(data = {}) {
  return request({
    url: '/inventoryGoodss/listGoods',
    method: 'post',
    data,
  })
}

// 生成物料代码（新增物料）
export const generateGoodsCode = (params) => {
  return request({
    url: '/inventoryGoodss/addCode',
    method: 'get',
    params,
  })
}

// 入库单付款
export const inventoryInPay = (data) => {
  return request({
    url: `/inventoryIns/pay/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 出库单收款
export const inventoryOutCollect = (data) => {
  return request({
    url: `/inventoryOuts/pay/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}

// 出库单-收款列表
export const getPayListOut = (data) => {
  return request({
    url: '/inventoryOuts/pagePayDetail',
    method: 'post',
    data: { ...data, checkStatus: 3 },
  })
}

// 按部门出库单统计汇总
export const inventoryDeptSummary = (data) => {
  return request({
    url: '/inventoryStocks/summaryDept',
    method: 'post',
    data,
  })
}

// 出库单 费用付款及进销存根据部门id(depId)查询合同编号及地址接口
export const storeLeasingAmortizationGetContractCodeAndAddress = (depId) => {
  return request({
    url: `/storeAmortizations/depId/${depId}`,
    method: 'get',
  })
}

//todo  列表
export function listConfig(params) {
  return request({
    url: '/inventoryConfigs/listData',
    method: 'get',
    params,
  })
}

//todo  冲借款
export function loanReversal(data) {
  return request({
    url: `/inventoryIns/loanReversal/${data.id}/${data.version}`,
    method: 'put',
    data,
  })
}
