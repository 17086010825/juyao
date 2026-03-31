/*
 * @Description: 租赁房源详情
 * @Date: 2023-02-21 15:11:03
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 11:26:25
 * @FilePath: \juyao-business\src\views\house\rent\detail\store\useRentDetailStore.ts
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'

import * as api from '@/api/house/rent/detail'

export const useRentDetailStore = defineStore('rentDetail', () => {
  const detailState = reactive({
    active: 'baseInfo',
    detailData: {},
    codeDeal: '',
  })

  /* 获取房源详情 */
  const queryDetails = async (id) => {
    const res = await api.queryDetails(id)
    detailState.detailData = res.data || {}
  }

  return {
    detailState,
    queryDetails,
  }
})
