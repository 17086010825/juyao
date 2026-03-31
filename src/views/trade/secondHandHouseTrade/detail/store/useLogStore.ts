/*
 * @Author: bowen
 * @Date: 2023-04-25 18:18:42
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 18:19:56
 * @Description: 日志管理
 */
import { defineStore } from 'pinia'
import * as api from '@/api/backmanagement'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()

export const useLogStore = defineStore('secondHandTradeLog', () => {
  const list = ref<any>([])
  const listParams = reactive({
    size: 10,
    current: 1,
    businessId: '',
  })

  const getList = () => {
    api
      .businessLog({
        ...listParams,
        businessId: infoStore.primaryInfo.businessId,
      })
      .then((res) => {
        list.value = res.data
      })
  }

  return {
    list,
    listParams,
    getList,
  }
})
