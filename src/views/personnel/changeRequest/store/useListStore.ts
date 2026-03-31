/*
 * @Author: bowen
 * @Date: 2022-11-03 11:07:44
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-28 13:05:55
 * @Description: 列表store
 */
import { defineStore } from 'pinia'
import { changeLogList } from '@/api/personnel'

export const useListStore = defineStore('changeLogList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    queryDate: [],
    checkStatus: null,
    userId: null,
    changeType: null,
  })

  const listParams = reactive(defaultListParams())

  const beforeSearch = (params) => {
    params.userId = params.userId?.length > 0 ? params.userId[params.userId.length - 1] : null
    return params
  }

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await changeLogList(beforeSearch(listParams))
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
