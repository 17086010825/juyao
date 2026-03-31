/*
 * @Author: bowen
 * @Date: 2023-03-19 09:24:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-03 14:31:37
 * @Description: 分成管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/rent/detail/revenueShare'
import { useInfoStore } from '@/views/trade/rent/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useRevenueShareStore = defineStore('rentTradeRevenueShare', () => {
  const list = ref<any>([])

  const getList = () => {
    api.revenueShareList({ dealId: infoStore.primaryId }).then((res) => {
      if (res.code === 200) {
        list.value = res.data
      }
    })
  }

  return {
    list,
    getList,
  }
})
