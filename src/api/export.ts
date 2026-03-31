import { http } from '../utils/http'
export const request = (config: any) => {
  return http.request(config.method, config.url, config.data, config)
}

const isProduction = (
  process.env || {
    VUE_APP_BASE_API: 'http://47.110.70.177:8083/',
  }
).VUE_APP_BASE_API?.includes('api.hezhongfangchan.com')

// 期初保证金
export const bondPeriod = (data) => {
  return request({
    url: '/happenBondPeriod/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 缴纳保证金
export const happenBond = (data) => {
  return request({
    url: '/happenBond/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 提取保证金
export const happenBondExtract = (data) => {
  return request({
    url: '/happenBondExtract/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 退还保证金
export const happenBondRelation = (data) => {
  return request({
    url: '/happenBondRelation/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 保证金序时簿
export const happenBondBook = (data) => {
  return request({
    url: '/happenBondBook/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 支付保证金
export const happenBondPay = (data) => {
  return request({
    url: '/happenBondPay/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 封盘收款单
export const sealCollection = (data) => {
  return request({
    url: '/sealCollection/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 封盘返还单
export const sealCollectionReturn = (data) => {
  return request({
    url: '/sealCollectionReturn/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 二手合同列表
export const dealSecond = (data) => {
  return request({
    url: '/dealSecond/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 预售证列表
export const presellExport = (data) => {
  return request({
    url: '/housePresell/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 佣金规则导出
export const commissionExport = (data) => {
  return request({
    url: '/commissionRule/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 到访单导出
export const visitListExport = (data) => {
  return request({
    url: `/appHouse/visitExport`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 认筹单导出
export const raiseListExport = (data) => {
  return request({
    url: `/appHouse/raiseExport`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 认购单导出
export const subscribeListExport = (data) => {
  return request({
    url: `/appHouse/subExport`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 一手全部导出
export const oneHandExport = (obj) => {
  return request({
    url: '/dealsNewHouse/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 租赁全部导出
export const leaseExport = (obj) => {
  return request({
    url: '/dealLease/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 导出合同
export const exportExcel = (obj) => {
  return request({
    baseURL: isProduction
      ? 'http://47.96.22.228:8083'
      : process.env.VUE_APP_BASE_API,
    url: '/exportExcel/exportExcel',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 精英会会标收款单导出
export const eliteWageExport = (obj) => {
  return request({
    url: '/wageEliteDetail/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 进销存-期初数据导出
export const storeBeginningExport = (data) => {
  return request({
    url: '/inventoryPeriod/export',
    method: 'post',
    responseType: 'arraybuffer',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 进销存-即时库存导出
export const timeInventoryExport = (data) => {
  return request({
    url: '/inventoryImmediate/export',
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 转介绍导出全部
export function exportIntroducer(data) {
  return request({
    url: `/introducer/wage/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 3,
  })
}

// 金融全部导出
export const financialExport = (obj) => {
  return request({
    url: '/financeContract/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 限时(交易)包销全部导出
export const limitExport = (obj) => {
  return request({
    url: '/dealTimeLimit/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 闪卖(列表)全部导出
export const flashExport = (obj) => {
  return request({
    url: '/dealFlash/export',
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 人事档案(列表)全部导出
export const archiveExport = (obj) => {
  return request({
    url: `/sysUserDetail/static/excel`,
    method: 'post',
    data: obj,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 工资A表导出全部
export function wageAExport(data) {
  return request({
    url: `/wageDeal/summaryExport`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 后勤工资单导出
export function wageJobPayrollExport(data) {
  return request({
    url: '/wageJobPayroll/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}
// 租赁合同导出全部
export function storeLeaseExport(data) {
  return request({
    url: `/storeLeasingDetails/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}
// 分租合同导出全部
export function storeSubLeaseExport(data) {
  return request({
    url: `/storeSubletLeasingDetail/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 付款导出全部
export function paymentExport(data) {
  return request({
    url: `/storeLeasingPayments/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 收款导出全部
export function receiptExport(data) {
  return request({
    url: `/storeCollections/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 大股东清单逻辑校验导出
export const shareholderValidateExport = () => {
  return request({
    url: `/account/logicVerifyAll`,
    method: 'post',
    responseType: 'blob',
    timeout: 1000 * 60 * 10,
  })
}

// 大股东清单逻辑校验导出(根据清单月份导出)
export const currentShareholderValidateExport = (data) => {
  return request({
    url: `/account/logicVerify`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 大股东清单业校验导出
export const shareholderPerformanceExport = (data) => {
  return request({
    url: `/account/performanceVerify`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 老店长清单业校验导出
export const grayShopPerformanceExport = (data) => {
  return request({
    url: `/account/oldPerformanceVerify`,
    method: 'post',
    responseType: 'blob',
    params: data,
    timeout: 1000 * 60 * 10,
  })
}

// 物料盘点表导出
export const goodsCheckedExport = (data) => {
  return request({
    url: '/inventoryScheme/export',
    method: 'post',
    responseType: 'blob',
    params: data,
    timeout: 1000 * 60 * 10,
  })
}

// 出库单导出全部
export const inventoryOutExport = (data) => {
  return request({
    url: '/inventoryOut/export',
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 端口收费管理
export const portChargeExport = (data) => {
  return request({
    url: `/portCharges/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 端口每日对账
export const reconExport = (data) => {
  return request({
    url: `/portApplyVerifies/export/verify`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 端口资料
export const portInfoExport = (data) => {
  return request({
    url: `/portInfos/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 端口缴费管理
export const portPayExport = (data) => {
  return request({
    url: `/portPay/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 10,
  })
}

// 店长工资C
export const shareholderWageCExport = (data) => {
  return request({
    url: `/shareholderWage/deriveExcleByShopC`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 30, // 30分钟
  })
}

// 店长工资D
export const shareholderWageDExport = (data) => {
  return request({
    url: `/shareholderWage/deriveExcleByShopD`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 30, // 30分钟
  })
}

// 大股东清单-数据导出
export const shareholderDataExport = (data) => {
  return request({
    url: `/account/dataVerify`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 30, // 30分钟
  })
}

// 个人业绩排名-数据导出
export const rankingPersonalExport = (data) => {
  return request({
    url: `/rankingPersonal/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 总监工资-总监工资A表-数据导出
export const directorWageAExport = (data) => {
  return request({
    url: `/shareDirectorWageC/deriveExcleByDirectorA`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 总监工资-总监工资A表-数据导出
export const directorWageCExport = (data) => {
  return request({
    url: `/shareDirectorWageC/deriveExcleByDirectorA`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 经济人工资-导出工资数据
export const agentExportExcel = (data) => {
  return request({
    baseURL: isProduction
      ? 'http://47.96.22.228:8083'
      : process.env.VUE_APP_BASE_API,
    url: `/exportExcel/wageExportExcel`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 对账系统-导出全部
export const reconciliationExport = (data) => {
  return request({
    url: `/dealNewsHouseReconciliation/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 入库单序时簿-导出全部
export const inputOrder = (data) => {
  return request({
    url: `/inventoryIn/exportExcel`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 职务人员关系-渠道部部门导出
export const channelDeptExport = (params) => {
  return request({
    url: `/jobDeptSet/export`,
    method: 'post',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

export const businessExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/business/type/rate`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const shopExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/performance/ranking`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const districtExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/precision/village`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const vipExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/vip`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const newExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/new/house/commercial/opportunity/conversion`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const secondHandExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/second/hand`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
export const newHousePlatformExport = (params) => {
  return request({
    url: `/statistics/majordomo/list/export/new/house/platform/deal/ranking`,
    method: 'get',
    responseType: 'blob',
    params,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 店长工资C- 本月实收业绩与大股东清单核对
export const verifyRealityWageCExport = (data) => {
  return request({
    url: `/shareholderWage/verifyRealityInventory`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 后勤工资-导出全部
export const statisticsWageExport = (data) => {
  return request({
    url: `/logisticsSalary/deriveExcle`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 店长工资前置校验数据导出
export const prepositionWageCExport = (data) => {
  return request({
    url: `/shareholderWage/prepositionContentExport`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 费用摊销导出全部
export const storeExpensesAmortizationExport = (data) => {
  return request({
    url: `/storeExpensesAmortization/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 物品摊销导出全部
export const storeItemsAmortizationExport = (data) => {
  return request({
    url: `/storeItemsAmortizations/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 房租兑费摊销导出全部
export const storeAmortizationDocumentExport = (data) => {
  return request({
    url: `/storeAmortizationDocument/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 房租兑费摊销-房租兑费摊销导出
export const exportByMonthly = (data) => {
  return request({
    url: `/storeDocuments/exportExcelByMonthly`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 装修费用摊销导出全部
export const storeDecorationAmortizationExport = (data) => {
  return request({
    url: `/storeExpensesAmortization/export`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}
// 装修费用摊销-装修兑费摊销导出
export const renovationExport = (data) => {
  return request({
    url: `/storeDecorations/exportExcelByMonthly`,
    method: 'post',
    responseType: 'blob',
    data,
    timeout: 1000 * 60 * 60 * 2, // 120分钟
  })
}

// 摊销门店管理-导出全部
export const amortizationExport = (data) => {
  return request({
    url: '/storeAmortizations/export',
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 摊销门店管理-日摊比例导出
export const amortizationDayExport = (data, monthly) => {
  return request({
    url: `/storeAmortizations/exportMonthly/${monthly}`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 奖励记录-下载奖励模板
export const incentiveTemplate = () => {
  return http.get(`/brokerWageAwards/template`, { responseType: 'blob' })
}

// 奖励记录-下载罚款模板
export const penaltyTemplate = () => {
  return http.get(`/brokerWageFines/template`, { responseType: 'blob' })
}

// 交款审核-对账模板
export const paymentTemplate = () => {
  return http.get(`/vouchers/accounts/template`, { responseType: 'blob' })
}

// 工资发放-对账模板
export const wageGrantExport = (data: object) => {
  return request({
    url: `/wageGrantWages/export`,
    method: 'post',
    data,
    responseType: 'blob',
    timeout: 1000 * 60 * 60 * 2,
  })
}

// 工资发放-下载回执单模板
export const grantWageTemplate = () => {
  return http.get(`/wageGrantWages/receipt/template`, { responseType: 'blob' })
}
