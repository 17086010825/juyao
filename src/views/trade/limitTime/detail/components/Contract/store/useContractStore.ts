/*
 * @Author: bowen
 * @Date: 2023-02-08 09:46:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-11 14:15:35
 * @Description: file content
 */
import { defineStore } from 'pinia'
export const useContractStore = defineStore('secondHandTradeContract', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    current: 1,
    size: 10,
  })

  const listParams = reactive(defaultListParams())

  const beforeGet = (searchParams) => {
    if (!searchParams) {
      return {}
    }
    // if (searchParams) {
    // }
    return searchParams
  }
  const getList = async () => {
    listLoadingStatus.value = true
    // const params = await beforeGet(listParams)
    // const res: any = await newHouseList(params)
    // list.value = res.data
    // listTotal.value = res.total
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
