/*
 * @Author: bowen
 * @Date: 2023-04-21 09:36:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 17:47:00
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/notice'
export const useInfoStore = defineStore('shopManagerSalaryWarZone', () => {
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
    try {
      const res: any = await api.noticeList(listParams)
      list.value = res.data
      listTotal.value = res.total
    } catch (error) {
    } finally {
      listLoadingStatus.value = false
    }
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
})
