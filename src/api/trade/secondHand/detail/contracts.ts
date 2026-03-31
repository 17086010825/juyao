/*
 * @Author: bowen
 * @Date: 2023-03-15 19:54:41
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 19:55:58
 * @Description: 合同管理
 */

import { http } from '@/utils/http'

/**
 * @description: 合同无分页列表
 * @param {*} data
 * @return {*}
 */
export const contractList = async (data): Promise<IResponse> => {
  return http.get(`/secondDealContracts/list/${data.id}`)
}
