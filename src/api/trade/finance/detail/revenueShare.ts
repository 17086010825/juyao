/*
 * @Author: bowen
 * @Date: 2023-03-19 09:19:05
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 15:59:32
 * @Description: 分成管理
 */
import { http } from '@/utils/http'

/**
 * @description: 分成列表
 * @param {*}
 * @return {*}
 */
export const revenueShareList = (data): Promise<any> => {
  return http.get(`/shares/finance/${data.dealId}`)
}

/**
 * @description: 保存分成
 * @param {*}
 * @return {*}
 */
export const saveRevenueShare = (data): Promise<any> => {
  return http.post(`/shares/finance/saveShare/${data.shareId}`, {
    data: data.list,
  })
}
