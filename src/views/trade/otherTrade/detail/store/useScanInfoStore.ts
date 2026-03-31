/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 14:06:30
 * @Description: 文件扫描件
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/other/detail/scan'
import useEnum from '@/hook/useEnum'
import { useInfoStore } from '@/views/trade/otherTrade/detail/store/useInfoStore'
const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()

export const useScanInfoStore = defineStore('otherTradeDetailScan', () => {
  const info = ref<any>({})
  const types = ref<any>([])
  const params = reactive({
    dealId: null,
    dealType: null,
    fileType: 0,
  })
  // 上传按钮权限
  const btnPermCodes = ref([])

  const getInfo = async () => {
    params.dealType = infoStore.primaryInfo.dealType || 4
    await api.izShowBtn({ dealId: infoStore.primaryId }).then((res) => {
      btnPermCodes.value = res.data
    })
    await api.getType().then((res) => {
      if (res.code === 200) {
        types.value = res.data
        api.getList({ ...params, dealType: params.dealType }).then((res) => {
          if (res.code === 200) {
            info.value = res.data
          }
        })
      }
    })
    initEnum()
  }
  return {
    enumMap,
    btnPermCodes,
    info,
    types,
    params,
    getInfo,
  }
})
