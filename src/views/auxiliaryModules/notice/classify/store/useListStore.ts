/*
 * @Author: bowen
 * @Date: 2023-04-16 08:47:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-17 18:06:42
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/notice'
export const useListStore = defineStore('noticeClassify', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await api.noticeClassifyList()
    list.value = res.data
    listTotal.value = res.total
    listLoadingStatus.value = false
  }

  return {
    list,
    listTotal,
    listLoadingStatus,
    getList,
  }
})
