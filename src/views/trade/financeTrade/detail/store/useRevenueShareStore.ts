/*
 * @Author: bowen
 * @Date: 2023-03-19 09:24:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 16:16:22
 * @Description: 分成管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/finance/detail/revenueShare'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useRevenueShareStore = defineStore('financeRevenueShare', () => {
  const list = ref<any>([])

  const getList = () => {
    api.revenueShareList({ dealId: infoStore.primaryId }).then((res) => {
      if (res.code === 200) {
        list.value = res.data
        console.log(
          '🚀 ~ file: useRevenueShareStore.ts:20 ~ api.revenueShareList ~ res.data:',
          res.data,
        )
      }
    })
  }

  return {
    list,
    getList,
  }
})
