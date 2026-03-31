/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 10:12:30
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-16 14:28:20
 */

import { defineStore } from 'pinia'
export const useIndexStore = defineStore('intranetUp', () => {
  const tabList = reactive([
    { id: 1, name: '大区' },
    { id: 2, name: '集群' },
    { id: 3, name: '部门' },
    // { id: 4, name: '个人' },
  ])
  const tabActive = ref(1)
  const state = reactive({
    tabActive: 1
  })

  const tabHandel = (id) => {
    state.tabActive = id
  }

  return {
    tabList,
    state,
    tabHandel
  }
})