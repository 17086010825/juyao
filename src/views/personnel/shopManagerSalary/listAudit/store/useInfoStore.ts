/*
 * @Author: bowen
 * @Date: 2023-04-21 09:36:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 16:38:05
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/notice'
export const useInfoStore = defineStore('shopManagerSalaryListAudit', () => {
  const list = ref([])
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
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  return {
    list,
    listLoadingStatus,
    listParams,
    getList,
    listParamsReset,
  }
})
