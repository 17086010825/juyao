/*
 * @Author: bowen
 * @Date: 2023-04-16 08:47:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 15:54:28
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/pressReleases'
export const useListStore = defineStore('pressReleases', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    title: '',
    creatorTimes: [],
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await api.pressReleasesList(listParams)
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
})
