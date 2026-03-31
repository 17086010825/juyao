/*
 * @Author: bowen
 * @Date: 2023-04-21 09:36:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 16:38:14
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/notice'
export const useInfoStore = defineStore(
  'directorSalaryLifetimeCommissionBroker',
  () => {
    const list = ref([])
    const listTotal = ref(0)
    const listLoadingStatus = ref(false)

    const defaultListParams = () => ({
      size: 10,
      current: 1,
    })

    const listParams = reactive(defaultListParams())

    const getList = async () => {
      listLoadingStatus.value = true
      const res: any = await api.noticeList(listParams)
      list.value = res.data
      listTotal.value = res.total
      listLoadingStatus.value = false
    }

    const listParamsReset = () => {
      Object.assign(listParams, defaultListParams())
    }

    return {
      list,
      listTotal,
      listLoadingStatus,
      listParams,
      getList,
      listParamsReset,
    }
  },
)
