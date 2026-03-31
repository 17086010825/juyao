/*
 * @Author: bowen
 * @Date: 2022-11-03 11:07:44
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-11 08:55:32
 * @Description: 列表store
 */
import { defineStore } from 'pinia'
import { buildingRequestList } from '@/api/house/newHouse/buildingRequest/list'

export const useListStore = defineStore('buildingRequestList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    villageName: '',
    checkStatus: '',
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await buildingRequestList(listParams)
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
