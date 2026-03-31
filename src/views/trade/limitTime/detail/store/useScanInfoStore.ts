/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-10 11:10:34
 * @Description: 文件扫描件
 */
import { defineStore } from 'pinia'
import * as api from '@/api/trade/limit/detail/scan'
import useEnum from '@/hook/useEnum'
import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
const { enumMap, initEnum } = useEnum()
const infoStore = useInfoStore()

export const useScanInfoStore = defineStore('limitTradeDetailScan', () => {
  const info = ref<any>({})
  const types = ref<any>([])
  const params = reactive({
    dealId: null,
    dealType: infoStore.primaryInfo.dealType,
    fileType: 0,
  })
  // 上传按钮权限
  const btnPermCodes = ref([])

  const getInfo = () => {
    api.izShowBtn({ dealId: infoStore.primaryId }).then((res) => {
      btnPermCodes.value = res.data
    })
    api.getType().then((res) => {
      if (res.code === 200) {
        types.value = res.data
        api.getList(params).then((res) => {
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
