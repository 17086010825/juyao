/*
 * @Author: bowen
 * @Date: 2023-03-15 19:56:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 20:21:52
 * @Description: 合同
 */
import { defineStore } from 'pinia'
import { contractList } from '@/api/trade/secondHand/detail/contracts'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useContractStore = defineStore('secondHandTradeContract', () => {
  const list = ref<any>([])

  const getList = () => {
    contractList({ id: infoStore.primaryId }).then((res) => {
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
