/*
 * @Author: bowen
 * @Date: 2023-03-19 09:24:04
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-24 08:53:40
 * @Description: 分成管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/newHouse/detail/revenueShare'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import useEnum from '@/hook/useEnum'

const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()

export const useRevenueShareStore = defineStore(
  'newHouseTradeRevenueShare',
  () => {
    const list = ref<any>([])

    const getList = () => {
      api.revenueShareList({ dealId: infoStore.primaryId }).then((res) => {
        if (res.code === 200) {
          list.value = res.data
          console.log(
            '🚀 ~ file: useRevenueShareStore.ts:25 ~ api.revenueShareList ~ res.data:',
            res.data,
          )
        }
      })
      // initEnum()
    }

    return {
      enumMap,
      list,
      getList,
    }
  },
)
