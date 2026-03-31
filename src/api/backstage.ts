import { http } from '@/utils/http'

// 选项配置-分页
export function systemOptionPage(data) {
  return http.post(`/adminOptions/page`, { data })
}

// 选项配置-初始化
export function systemOptionInit() {
  return http.get(`/adminOptions/init`)
}
// 选项配置-配置
export function systemOptionDetailList(data) {
  return http.get(`/adminOptions/detail/list/${data.id}`)
}
// 选项配置-保存
export function systemOptionDetailSave(data) {
  return http.post(`/adminOptions/detail`, { data })
}
// 选项配置-更新
export function systemOptionDetailUpdate(data) {
  return http.put(`/adminOptions/detail/${data.id}/${data.version}`, { data })
}
// 选项配置-删除
export function systemOptionDetailDel(data) {
  return http.delete(`/adminOptions/${data.id}/${data.version}`)
}
// 选项配置-启用
export function systemOptionDetailEnable(data) {
  return http.put(`/adminOptions/enable/${data.id}/${data.version}`)
}
// 选项配置-禁用
export function systemOptionDetailDisEnable(data) {
  return http.put(`/adminOptions/disable/${data.id}/${data.version}`)
}
// 选项配置-查看
export function systemOptionDetailGet(data) {
  return http.get(`/adminOptions/detail/${data.id}`)
}
// 选项配置-保存备注
export function systemOptionDetailSaveRemark(data) {
  return http.put(`/adminOptions/remark/${data.id}/${data.version}`, { params: data })
}
