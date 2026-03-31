/*
 * @Author: bowen
 * @Date: 2023-03-14 16:19:54
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 11:00:50
 * @Description: 合同
 */

import { http } from '@/utils/http'

// 合同模版列表-创建交易时查询 不分页
export const dealConfigTemplatesList = (data) =>
  http.get(`/dealConfigTemplates/list/${data.dealType}/${data.contractType}`)
// 陪签人 不分页
export const dealConfigSignsList = () => http.get(`/dealConfigSigns/list`)
// 保存合同
export const secondDealContractsSave = (data) =>
  http.post(`secondDealContracts`, { data })
// 起草方式枚举
export const adminBasicConfigsEnum = (data) =>
  http.get(`/adminBasicConfigs/type/${data.type}`)
/**-------*/

// 二手合同详情
export const secondDealContractsDetail = (data) =>
  http.get(`/secondDealContracts/${data.id}`)

// 二手合同内容保存
export const secondDealContractsContentSave = (data) =>
  http.put(`/secondDealContracts/saveSecond`, { data })
// 二手交易合同-提交
export const secondDealContractsSbcdeimnostu = (data) => {
  return http.put('secondDealContracts/submitSecond', { data })
}
// 二手交易合同-撤回
export const secondDealContractsRecall = (data) => {
  return http.post(`secondDealContracts/recall/${data.id}/${data.version}`)
}

// 无章打印
export const printWithoutStamp = (data) => {
  return http.post(
    `secondDealContracts/printWithoutStamp/${data.id}/${data.version}`,
  )
}

// 签章
export const signWithStamp = (data) => {
  return http.post(
    `secondDealContracts/signWithStamp/${data.id}/${data.version}`,
  )
}
// 发起线上签约回显
export const initiateOnlineSigningDetail = (data) => {
  return http.post(
    `secondDealContracts/onlineSigning/${data.id}/${data.version}`,
  )
}
// 重新发起线上签约回显
export const secondDealContractsSeginr = (data) => {
  return http.post(`/secondDealContracts/reSign/${data.id}/${data.version}`)
}

// 发起线上签约
export const initiateOnlineSigning = (data) => {
  return http.post(`/secondDealContracts/signSave`, { data })
}

// 线下签约
export const offlineSigning = (data) => {
  return http.post(
    `secondDealContracts/offlineSigning/${data.id}/${data.version}`,
  )
}
// 线下签约提交
export const offlineSignSubmit = (data) => {
  return http.put(`secondDealContracts/submitOfflineSecond`, { data })
}
// 有章打印
export const printWithStamp = (data) => {
  return http.get(`secondDealContracts/seal/print/${data.contractId}`)
}

// 查看签约情况
export const viewSigningStatus = (data) => {
  return http.get(`/secondDealContracts/checkSign/${data.id}`)
}

// 查看审核情况
export const viewAuditStatus = (data) => {
  return http.get(`/secondDealContracts/checkState/${data.id}`)
}

// 重新发起线上签约
export const reInitiateOnlineSigning = (data) => {
  return http.post(
    `secondDealContracts/reInitiateOnlineSigning/${data.id}/${data.version}`,
  )
}

// 终止签约
export const terminateSigning = (data) => {
  return http.post(`secondDealContracts/break/${data.id}/${data.version}`)
}
// 完成签约
export const secondDealContractsCompleteSigning = (data) => {
  return http.post(`secondDealContracts/completeSigning`, { data })
}
// 查看合同原件
export const viewOriginalContract = (data) => {
  return http.get(
    `secondDealContracts/viewOriginalContract/${data.id}/${data.version}`,
  )
}

// 上传合同扫描件
export const uploadScannedContract = (data) => {
  return http.put(`/secondDealContracts/uploadScanFile`, { data })
}

// 变更
export const modifyContract = (data) => {
  return http.post(`secondDealContracts/changeSecond`, { data })
}

// 解约
export const terminateContract = (data) => {
  return http.post(`secondDealContracts/cancellationSecond`, { data })
}
// 删除
export const secondDealContractsDel = (data) => {
  return http.delete(`secondDealContracts/${data.id}/${data.version}`, { data })
}

/**-------*/

// 合同审核-列表分页
export const dealContractChecksPage = (data) => {
  return http.post('/flow/dealContractChecks/page', { data })
}
// 合同审核-查看详情
export const dealContractChecksDetail = (data) => {
  return http.get(`/flow/dealContractChecks/${data.recordId}`)
}

// 合同审核-驳回
export const dealContractChecksCheckReject = (data) => {
  return http.put(`/flow/dealContractChecks/checkReject`, { data })
}
// 合同审核-通过
export const dealContractChecksCheckAdopt = (data) => {
  return http.put(`/flow/dealContractChecks/checkAdopt`, { data })
}
// 合同模版-分页
export const secondHandContractPage = (data) => {
  return http.post('dealConfigTemplates/list', { data })
}
// 合同模版-分页
export const contractTemplate = (data) => {
  return http.put('dealConfigTemplates/{id}/{version}', { data })
}
