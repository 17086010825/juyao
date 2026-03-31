/*
 * @Author: bowen
 * @Date: 2023-04-19 15:06:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 15:19:57
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/auxiliaryModules/pressReleases'
export const useNewsStore = defineStore('homeNews', () => {
  const list = ref([])

  const listLoadingStatus = ref(false)

  const getList = async () => {
    try {
      listLoadingStatus.value = true
      const res: any = await api.getPressReleases()
      list.value = res.data
    } catch (error) {
    } finally {
      listLoadingStatus.value = false
    }
  }

  const read = async (id) => {
    await api.previewPressReleasesDetail({ id })
  }
  return {
    list,
    listLoadingStatus,
    getList,
    read,
  }
})
