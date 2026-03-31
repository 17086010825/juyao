/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 11:08:51
 * @Description: 新房跟进store
 */
import { defineStore } from 'pinia'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
import * as api from '@/api/trade/newHouse/detail/follow'

export const useFollowStore = defineStore('newHouseTradeDetailFollow', () => {
  const infoStore = useInfoStore()

  const listLoadingStatus = ref(false)
  const followInfo = ref<any>([])
  const followTotal = ref(0)

  const followParams = reactive({
    current: 1,
    size: 20,
    dealId: null,
    dealType: null,
  })
  // 按钮权限
  const btnPermCodes = ref([])

  const getFollowInfo = async () => {
    followParams.dealType = infoStore.primaryInfo.dealType
    listLoadingStatus.value = true
    await api.izShowBtn({ dealId: infoStore.primaryId }).then((res) => {
      btnPermCodes.value = res.data
    })
    api
      .getFollowList({
        ...followParams,
        dealType: infoStore.primaryInfo.dealType,
      })
      .then((res) => {
        if (res.code === 200) {
          followInfo.value = res.data
          followTotal.value = res.total
        }
      })

    listLoadingStatus.value = false
  }

  const saveFollowInfo = async (data) => {
    return await api.saveFollow({
      ...data,
      dealId: infoStore.primaryId,
      dealCode: infoStore.primaryInfo.dealCode,
      dealType: infoStore.primaryInfo.dealType,
    })
  }
  return {
    followInfo,
    followTotal,
    btnPermCodes,
    listLoadingStatus,
    followParams,
    getFollowInfo,
    saveFollowInfo,
  }
})
