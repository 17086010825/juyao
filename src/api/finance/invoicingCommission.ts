/*
 * @Description:财务-开发票结佣
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-23 15:40:20
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-31 14:05:38
 */
import { http } from '@/utils/http'

// 开发票结佣-分页
export const dealNewsInvoicesPage = (data) =>
  http.post(`dealNewsInvoices/page`, { data })
// 开发票结佣-详情
export const dealNewsDetail = (data) => http.get(`/dealNewsInvoices/${data.id}`)
// 发票-详情
export const dealNewsInvoiceDetail = (data) =>
  http.get(`/dealNewsInvoice/${data.id}`)

// 开发票/结佣-开发票-我方开票主体查询列表数据
export const dealNewsInvoiceSubjectsList = (data) =>
  http.get(`/dealNewsInvoiceSubjects/list/${data.type}`)
// 开发票结佣-保存
export const dealNewsInvoicesSave = (data) =>
  http.post(`/dealNewsInvoice`, { data })
// 开发票结佣-修改
export const dealNewsInvoicesUpdate = (data) =>
  http.put(`/dealNewsInvoice/${data.id}/${data.version}`, { data })

// 开发票结佣-保存结佣
export const dealNewsCommissionsSave = (data) =>
  http.post(`/dealNewsCommissions`, { data })
// 发票-分页
export const dealNewsInvoicePage = (data) =>
  http.post(`dealNewsInvoice/page`, { data })
// 发票- 作废
export const dealNewsInvoiceDiscard = (data) =>
  http.put(`/dealNewsInvoice/discard/${data.id}/${data.version}`, { data })

// 分佣-分页
export const dealNewsCommissionsPage = (data) =>
  http.post(`dealNewsCommissions/page`, { data })
// 分佣-详情
export const dealNewsCommissionsDetial = (data) =>
  http.get(`dealNewsCommissions/${data.id}`, { data })
// 分佣-确认
export const dealNewsCommissionsUpdate = (data) =>
  http.put(`/dealNewsCommissions/${data.id}/${data.version}`, { data })