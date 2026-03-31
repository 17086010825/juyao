/*
 * @Author: bowen
 * @Date: 2023-04-17 14:17:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 14:24:41
 * @Description: file content
 */
import { http } from '@/utils/http'

// 列表
export const pressReleasesList = (data) =>
  http.post(`/broadcasts/page`, { data })

// 推送首页
export const pushHome = (data) =>
  http.put(`/broadcasts/push/${data.id}/${data.isPush}`)

// 删除
export const deletePressReleases = (data) =>
  http.delete(`/broadcasts/delete/${data.id}`)

// 新增
export const createPressReleases = (data) =>
  http.post(`/broadcasts/save`, { data })

// 编辑
export const editPressReleases = (data) =>
  http.put(`/broadcasts/upBroadcast/${data.id}`, { data })

// 获取推送首页新闻播报
export const getPressReleases = () => http.get(`/broadcasts/getBroadcastList`)

// 首页查看详情新闻播报
export const previewPressReleasesDetail = (data) =>
  http.get(`/broadcasts/getDetail/${data.id}`)
