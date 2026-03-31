/*
 * @Author: bowen
 * @Date: 2023-04-19 14:03:33
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 14:04:53
 * @Description: file content
 */
import { http } from '@/utils/http'

// 喜报列表
export const goodNewsList = () => http.get(`/goodNews/list`)

// 首页-荣誉殿堂详情列表
export const hallOfHonourList = () => http.get(`/honorPalaces/list`)
// 首页-荣誉殿堂详情列表-设置首页
export const hallOfHonourSetSetting = (data) =>
  http.get(`/home/${data.id}/${data.flag}`)

// 首页-弹通知公告
export const getHomeNotice = () => {
  return http.get(`/noticeManages/ballHomeNotice`)
}
