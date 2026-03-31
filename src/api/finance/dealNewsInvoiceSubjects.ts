import { http } from '@/utils/http'
/**
 * @description: 开票主体
 * @param {*} data
 * @return {*}
 */
// 开票主体-分页
export const dealNewsInvoiceSubjectsPage = (data) => http.post('dealNewsInvoiceSubjects/page', { data })
// 开票主体-删
export const dealNewsInvoiceSubjectsDelete = (data) => http.delete(`dealNewsInvoiceSubjects/${data.id}/${data.version}`)
// 开票主体-改
export const dealNewsInvoiceSubjectsUpdate = (data) =>
  http.put(`dealNewsInvoiceSubjects/${data.id}/${data.version}`, { data })
// 开票主体-增
export const dealNewsInvoiceSubjectsAdd = (data) => http.post('dealNewsInvoiceSubjects', { data })
// 开票主体-查
export const dealNewsInvoiceSubjectsDetail = (data) => http.get(`dealNewsInvoiceSubjects/${data.id}`)
// 开票主体-启用
export const dealNewsInvoiceSubjectsEnable = (data) =>
  http.put(`dealNewsInvoiceSubjects/enable/${data.id}/${data.version}`)
// 开票主体-禁用
export const dealNewsInvoiceSubjectsDisable = (data) =>
  http.put(`dealNewsInvoiceSubjects/disable/${data.id}/${data.version}`)
