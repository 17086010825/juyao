/*
 * @Author: bowen
 * @Date: 2023-04-12 10:53:44
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-12 10:58:38
 * @Description: 交易隐号通话
 */
import { http } from '@/utils/http'

interface DATA {
  businessId: string
  telId: string
  dealCode: string
}

// 二手交易
export const secondHandTradeCall = (data: DATA) =>
  http.get(
    `/yktSources/dealSecond/axCallOut/${data.businessId}/${data.telId}/${data.dealCode}`,
  )

// 新房交易
export const newHouseTradeCall = (data: DATA) =>
  http.get(
    `/yktSources/dealNews/axCallOut/${data.businessId}/${data.telId}/${data.dealCode}`,
  )

// 租赁交易
export const rentTradeCall = (data: DATA) =>
  http.get(
    `/yktSources/dealLease/axCallOut/${data.businessId}/${data.telId}/${data.dealCode}`,
  )

// 限时闪买交易
export const limitTradeCall = (data: DATA) =>
  http.get(
    `/yktSources/dealLimit/axCallOut/${data.businessId}/${data.telId}/${data.dealCode}`,
  )

// 金融交易
export const financeTradeCall = (data: DATA) =>
  http.get(
    `/yktSources/dealFinance/axCallOut/${data.businessId}/${data.telId}/${data.dealCode}`,
  )
