/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 15:16:28
 * @Description: 二手交易详情贷款store
 */
import { defineStore } from 'pinia'
import { loanList } from '@/api/trade/secondHand/detail/loan'

export const useLoanStore = defineStore('secondHandTradeDetailLoan', () => {
  const info = ref<any>({})

  const dealId = ref('')

  const getInfo = () => {
    loanList({ id: dealId.value }).then((res) => {
      if (res.code === 200) {
        info.value = res.data
      }
    })
  }

  return {
    info,
    dealId,
    getInfo,
  }
})
