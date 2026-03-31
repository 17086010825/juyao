/*
 * @Author: bowen
 * @Date: 2023-04-18 10:13:07
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 10:15:22
 * @Description: file content
 */
import { http } from '@/utils/http'

// 保存
export const saveFeedback = (data) => http.post(`/feedbacks/`, { data })

// 列表
export const feedbackList = (data) => http.post(`/feedbacks/page`, { data })

// 查看
export const previewFeedback = (data) => http.get(`/feedbacks/${data.id}`)

// 采纳
export const adopted = (data) => http.put(`/feedbacks/${data.id}`)

// 确认回复
export const confirmationOfResponse = (data) =>
  http.put(`/feedbacks/confirm/${data.id}`, { data })
