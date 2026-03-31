/*
 * @Author: bowen
 * @Date: 2023-04-16 08:47:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 20:35:40
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/notice'
export const useListStore = defineStore('noticeList', () => {
  const list = ref([])
  const classifyList = ref([])
  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    isPush: null,
    type: null,
    noticeDates: [],
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await api.noticeList(listParams)
    list.value = res.data
    listTotal.value = res.total

    api.noticeClassifyEnableList().then((res) => {
      classifyList.value = res.data
    })

    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  return {
    list,
    classifyList,
    listTotal,
    listLoadingStatus,
    listParams,
    getList,
    listParamsReset,
  }
})
