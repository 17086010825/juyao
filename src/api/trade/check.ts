import { http } from '@/utils/http'

// 分成审核-分页
export const sharesPage = (data) => http.post('shares/page', { data })

// 交接单审核-分页
export const handoverSlipPage = (data) => http.post('handoverSlip/check/page', { data })
// 垫佣审核-分页
export const advanceCheckPage = (data) => http.post('advanceCheck/page', { data })
// 成销审核-分页
export const saleConfirmCheckPage = (data) => http.post('saleConfirmCheck/page', { data })
// 成销审核-通过
export const saleConfirmCheckPass = (data) => http.put('saleConfirmCheck/checkAdopt', { data })
// 垫佣审核-通过
export const advanceCheckPass = (data) => http.put('advanceCheck/checkAdopt', { data })
// 交接单审核-通过
export const handoverSlipPass = (data) => http.put('handoverSlip/check/checkAdopt', { data })
// 分成管理-设置可修改
export const sharesSetUpdate = (data) => http.put(`shares/setUpdate/${data.id}/${data.version}`)
// 分成管理-结束修改
export const sharesSetEndUpdateUpdate = (data) => http.put(`shares/setEndUpdate/${data.id}/${data.version}`)
// 分成管理-详情
export const saresDetail = (data) => http.get(`shares/byIdShare/${data.id}`)
