/*
 * @Author: bowen
 * @Date: 2023-04-19 20:58:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 10:26:18
 * @Description: file content
 */
import { defineStore } from 'pinia'
import * as api from '@/api/home/index'
import { useModalStore } from '@/views/home/store/useModalStore'

export const useHomeStore = defineStore('home', () => {
  const goodNewsList = ref([])

  const listTotal = ref(0)

  const role = ref('admin')

  const listLoadingStatus = ref(false)

  const getGoodNewsList = async () => {
    listLoadingStatus.value = true
    const res: any = await api.goodNewsList()
    goodNewsList.value = res.data
    listLoadingStatus.value = false
  }

  /**
   * 首页公告弹窗
   */
  const showHomeNotice = async () => {
    const res: any = await api.getHomeNotice()
    const data = res.data || {}
    if (data.id) {
      const modalStore = useModalStore()
      modalStore.openModal('notice', data)
    }
  }

  const homeInit = () => {
    getGoodNewsList()
  }

  return {
    role,
    goodNewsList,
    listTotal,
    listLoadingStatus,
    getGoodNewsList,
    homeInit,
    showHomeNotice,
  }
})
