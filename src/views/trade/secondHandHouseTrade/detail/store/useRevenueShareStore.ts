/*
 * @Author: bowen
 * @Date: 2023-03-19 09:24:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-27 13:55:23
 * @Description: 分成管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/secondHand/detail/revenueShare'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useRevenueShareStore = defineStore(
  'secondHandTradeRevenueShare',
  () => {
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
  },
)
