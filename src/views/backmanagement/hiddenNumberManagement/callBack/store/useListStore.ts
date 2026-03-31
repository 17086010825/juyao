/*
 * @Author: bowen
 * @Date: 2023-01-31 10:33:38
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-01 14:08:00
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { callBackAll, callBackThreeMonth } from '@/api/backmanagement'

export const useListStore = defineStore('hiddenNumberList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const activeTab = ref('three')

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    tel: '',
    closeDate: '',
    user: [],
    userId: '',
    bindStatus: '',
    queryData: [],
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    const fn = {
      three: callBackThreeMonth,
      all: callBackAll,
    }
    listLoadingStatus.value = true
    const res: any = await fn[activeTab.value](listParams)
    console.log('🚀 ~ file: useListStore.ts:40 ~ getList ~ res', res)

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
    activeTab,
  }
})
