import { http } from '@/utils/http'

// 对账及付款-对账-分页
export const vouchersAccountsPage = (data) =>
  http.post(`vouchers/accounts/page`, { data })
// 对账及付款-对账-详情/回显
export const vouchersAccountsDetail = (data) =>
  http.get(`vouchers/accounts/${data.id}`)
// 对账及付款-对账-对账成功(失败)-查询信息
export const vouchersAccountsByIdAccount = (data) =>
  http.get(`vouchers/accounts/byIdAccount/${data.id}`)
// 对账及付款-对账-对账成功-确认
export const vouchersAccountsAcccountSuccess = (data) =>
  http.put(
    `vouchers/accounts/accountSuccess/${data.dealId}/${data.id}/${data.version}/${data.bankId}`,
  )
// 对账及付款-对账-对账失败-确认
export const vouchersAccountsAccountFail = (data) =>
  http.put(`vouchers/accounts/accountFail/${data.dealId}`, { data })

// 对账及付款-对账-批量对账
export const vouchersAccountsBatchAccount = (data) =>
  http.post(`vouchers/accounts/batchAccount`, { data })
// 对账及付款-对账-下载模版
export const vouchersAccountsTemplate = () =>
  http.get(`vouchers/accounts/template`, { responseType: 'blob' })

//=======付款
// 对账及付款-付款-下载模版

export const vouchersPaysTemplate = () =>
  http.get(`vouchers/pays/template`, { responseType: 'blob' })
// 对账及付款-付款-分页
export const vouchersPaysPage = (data) =>
  http.post(`vouchers/pays/page`, { data })

// 对账及付款-付款-定金返还单详情信息查询
export const vouchersSnapshotsSnapshotDepositReturnDetail = (data) => {
  return http.get(`/vouchers/snapshots/snapshotDepositReturnDetail/${data.id}`)
}
// 对账及付款-付款-退款单详情信息查询
export const VouchersAhnopssstSnapshotRefundDetail = (data) => {
  return http.get(`/vouchers/snapshots/snapshotRefundDetail/${data.id}`)
}
// 对账及付款-付款-成本付款单详情信息查询
export const vouchersSnapshotCostPayDetail = (data) => {
  return http.get(`vouchers/snapshots/snapshotCostPayDetail/${data.id}`)
}
// 对账及付款-付款-确认
export const vouchersPaysPay = (data) => {
  return http.put(
    `/vouchers/pays/pay/${data.dealId}/${data.id}/${data.version}`,
    { data },
  )
}
