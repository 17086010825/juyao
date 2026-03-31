/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2023-01-02 13:36:40
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 14:58:44
 * @FilePath: \juyao-business\src\views\house\second\detail\store\useSecondDetailStore.ts
 * @Description: 二手房详情函数
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'

import * as api from '@/api/house/second/detail'

export const useSecondDetailStore = defineStore('secondDetail', () => {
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
