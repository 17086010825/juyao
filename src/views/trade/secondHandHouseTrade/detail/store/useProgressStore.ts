/*
 * @Author: bowen
 * @Date: 2023-03-19 13:39:28
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 16:19:56
 * @Description: 办件进度
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/secondHand/detail/progress'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

export const useProgressStore = defineStore('secondHandTradeProgress', () => {
  const statusData = ref({
    handleStatus: null,
    handleStatusName: null,
  })
  const list = ref<any>([])
  const btnPerms = ref([])

  const getList = async () => {
    await api.progressBtnPerm({ dealId: infoStore.primaryId }).then((res) => {
      btnPerms.value = res.data
    })
    await api.getStatus({ dealId: infoStore.primaryId }).then((res) => {
      statusData.value = res.data
    })
    await api.getList({ dealId: infoStore.primaryId }).then((res) => {
      if (res.code === 200) {
        list.value = res.data
      }
    })
  }

  return {
    statusData,
    list,
    btnPerms,
    getList,
  }
})
