/*
 * @Author: bowen
 * @Date: 2022-11-04 09:32:12
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-18 13:02:09
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { formConfigList } from '@/api/backmanagement'

export const useFormConfigStore = defineStore('formConfig', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    current: 1,
    size: 10,
    module: '',
    formName: '',
  })

  const listParams = reactive(defaultListParams())

  const beforeGet = (searchParams) => {
    if (!searchParams) {
      return {}
    }

    return searchParams
  }
  const getList = async () => {
    listLoadingStatus.value = true
    const params = await beforeGet(listParams)
    const res: any = await formConfigList(params)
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
