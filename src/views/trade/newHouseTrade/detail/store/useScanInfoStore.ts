/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-23 14:00:59
 * @Description: 新房交易详情store
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/newHouse/detail/scan'
import useEnum from '@/hook/useEnum'
import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'
const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()

export const useScanInfoStore = defineStore('newHouseTradeDetailScan', () => {
  const info = ref<any>({})
  const types = ref<any>([])
  const params = reactive({
    dealId: null,
    dealType: null,
    fileType: 0,
  })
  // 上传按钮权限
  const btnPermCodes = ref([])

  const getInfo = () => {
    params.dealType = infoStore.primaryInfo.dealType
    api.izShowBtn({ dealId: infoStore.primaryId }).then((res) => {
      btnPermCodes.value = res.data
    })
    api.getType().then((res) => {
      if (res.code === 200) {
        types.value = res.data
        getList()
      }
    })
    initEnum()
  }
  const getList = () => {
    api
      .getList({ ...params, dealType: infoStore.primaryInfo.dealType })
      .then((res) => {
        if (res.code === 200) {
          info.value = res.data
        }
      })
  }

  return {
    enumMap,
    btnPermCodes,
    info,
    types,
    params,
    getInfo,
    getList,
  }
})
