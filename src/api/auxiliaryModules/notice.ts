/*
 * @Author: bowen
 * @Date: 2023-04-18 18:43:38
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 17:31:03
 * @Description: file content
 */
import { http } from '@/utils/http'

// 分类列表
export const noticeClassifyList = () => http.get(`/noticeClassify/list`)

// 分类启用禁用
export const noticeClassifyEnableDisable = (data) =>
  http.put(`/noticeClassify/status/${data.id}/${data.status}`)

// 分类新增
export const createClassifyNotice = (data) =>
  http.post(`/noticeClassify/save`, { data })

// 分类编辑
export const editClassifyNotice = (data) =>
  http.put(`/noticeClassify/update/${data.id}`, { data })

// 分类启用列表
export const noticeClassifyEnableList = () =>
  http.get(`/noticeClassify/getClassify`)

// 列表
export const noticeList = (data) => http.post(`/noticeManages/page`, { data })

// 设置投放
export const noticeSetUpPlacement = (data) =>
  http.put(`/noticeManages/push/${data.id}/${data.flag}/${data.hour}`)
// 设置置顶
export const noticeSetUpTop = (data) =>
  http.put(`/noticeManages/top/${data.id}/${data.flag}/${data.hour}`)
// 新增
export const createNotice = (data) => http.post(`/noticeManages/save`, { data })

// 编辑
export const editNotice = (data) =>
  http.put(`/noticeManages/update/${data.id}`, { data })

// 删除
export const deleteNotice = (data) =>
  http.put(`/noticeManages/delete/${data.id}`)

// 详情
export const noticeDetail = (data) =>
  http.get(`/noticeManages/getDetail/${data.id}`)
