import { http } from '@/utils/http'

/*
 * @Description:
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-03-28 10:06:08
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-29 14:05:00
 */
// 限时闪卖交易-分页
export const tradeLimitPage = (data) => {
  return http.post('dealLimitFlashInfo/queryLimitFlashPage', { data })
}

// 限时闪卖交易-创建交易
export const tradeLimitSave = (data) => {
  return http.post('dealLimitFlashInfo/addDeal', { data })
}

// 限时闪卖交易-房源信息查询（新增交易)
export const tradeLimitQuerySecondHouses = (params) => {
  return http.get('dealLimitFlashInfo/querySecondHouses', { params })
}
// 限时闪卖交易-编辑交易回显
export const tradeLimitQueryEditDealDetail = (params) => {
  return http.get('dealLimitFlashInfo/queryEditDealDetail', { params })
}
// 限时闪卖交易-编辑交易（编辑交易)
export const tradeLimitQueryUpdate = (params) => {
  return http.post('dealLimitFlashInfo/editDeal', { params })
}
// 限时闪卖交易-房源信息查询-房源点击限时闪卖（新增交易)
export const dealLimitFlashInfoQuerySecondVO = (params) => {
  return http.get('dealLimitFlashInfo/querySecondVO', {
    params,
  })
}
