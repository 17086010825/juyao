/*
 * @Author: bowen
 * @Date: 2023-04-18 13:13:40
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 16:49:22
 * @Description: file content
 */
import { http } from '@/utils/http'

// 分类列表
export const hallOfHonourList = (data) =>
  http.post(`/honorPalaces/page`, { data })

// 新增
export const createHallOfHonour = (data) =>
  http.post(`/honorPalaces/save`, { data })

// 是否投放
export const placementHallOfHonour = (data) =>
  http.put(`/honorPalaces/push/${data.id}/${data.flag}/${data.hour}`)

// 编辑
export const editHallOfHonour = (data) =>
  http.put(`/honorPalaces/editHonor/${data.id}`, { data })

// 删除
export const deleteHallOfHonour = (data) =>
  http.delete(`/honorPalaces/delete/${data.id}`)
