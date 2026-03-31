/*
 * @Author: bowen
 * @Date: 2023-04-16 08:47:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-18 18:41:14
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/hallOfHonour'
export const useListStore = defineStore('hallOfHonour', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    title: '',
    statisticsTime: '',
    isThrow: null,
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    try {
      const res: any = await api.hallOfHonourList(listParams)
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
