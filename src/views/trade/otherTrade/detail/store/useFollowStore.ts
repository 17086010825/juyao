/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 11:13:31
 * @Description: 二手跟进store
 */
import { defineStore } from 'pinia'
import { useInfoStore } from '@/views/trade/otherTrade/detail/store/useInfoStore'
import * as api from '@/api/trade/other/detail/follow'

export const useFollowStore = defineStore('otherTradeDetailFollow', () => {
  const infoStore = useInfoStore()

  const listLoadingStatus = ref(false)
  const followInfo = ref<any>([])
  const followTotal = ref(0)

  const followParams = reactive({
    current: 1,
    size: 20,
    dealId: null,
    /**
     *  2023/3/15 记录:
     *  传的枚举值
     *  DealTypeEnum:[
     *    {code: 1, label: "一手交易"},
     *    {code: 2, label: "二手交易"},
     *    {code: 3, label: "租赁交易"},
     *    {code: 4, label: "金融交易"},
     *    {code: 5, label: "限时闪买交易"}
     *  ]
     *
     *  2023/3/27 :
     *  改成让后端基本信息返回dealType 直接从infoStore.primaryInfo里取值
     */
    dealType: null,
  })

  // 按钮权限
  const btnPermCodes = ref([])

  const getFollowInfo = async () => {
    followParams.dealType = infoStore.primaryInfo.dealType || 4
    followParams.dealId = infoStore.primaryInfo.id
    listLoadingStatus.value = true
    await api.izShowBtn({ dealId: infoStore.primaryId }).then((res) => {
      btnPermCodes.value = res.data
    })
    await api
      .getFollowList({
        ...followParams,
        dealType: followParams.dealType,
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
      dealType: followParams.dealType,
    })
  }
  return {
    followInfo,
    followTotal,
    listLoadingStatus,
    followParams,
    btnPermCodes,
    getFollowInfo,
    saveFollowInfo,
  }
})
