/*
 * @Author: bowen
 * @Date: 2023-03-19 09:24:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-11 08:49:03
 * @Description: 分成管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/limit/detail/revenueShare'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useRevenueShareStore = defineStore(
  'limitTradeRevenueShare',
  () => {
    const investmentProfitsList = ref<any>([])
    const investmentRecordList = ref<any>([])

    const getList = () => {
      api.investmentProfitsList({ dealId: infoStore.primaryId }).then((res) => {
        if (res.code === 200) {
          investmentProfitsList.value = res.data
        }
      })
      api.investmentRecordList({ dealId: infoStore.primaryId }).then((res) => {
        if (res.code === 200) {
          investmentRecordList.value = res.data
        }
      })
    }

    return { investmentProfitsList, investmentRecordList, getList }
  },
)
