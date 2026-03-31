/*
 * @Description: 二手房源：新增房源store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-13 19:52:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-16 20:07:39
 */
import { defineStore } from 'pinia'
import * as api from '@/api/house/second/list'

export const useSecondFormStore = defineStore('secondFormStore', () => {
  const formConfig = reactive({
    // 用途
    purpose: null,
    // 是否可以新增房源
    isAddEnable: false,
    // 是否开启公盘
    isPublicEnable: false,
    // 是否开启私盘
    isPrivateEnable: false,
    // 公盘最大数量
    publicMax: 0,
    // 公盘剩余数量
    isPublicCount: 0,
    // 私盘最大数量
    privateMax: 0,
    // 私盘剩余数量
    isPrivateCount: 0,
    // 是否验重
    flagHeavyEdgeVerify: false,
    // 是否可以手动添加小区
    flagHand: false,
    // 是否禁用下一步
    isNextDisabled: true,
    // 小区是否需要更改(仅open-edit生效)
    flagEditVillage: false,
    // 座栋是否需要更改(仅open-edit生效)
    flagEditTung: false,
  })

  const setFormConfig = (data: object) => {
    Object.assign(formConfig, data)
    console.log('🚀 ~ file: useSecondFormStore.ts:44 ~ formConfig》》》》》》》》》》》》》》', formConfig)
  }

  /**
   * 获取新增房源表单配置
   * @param {number} purpose
   */
  const getAddFormConfig = async (purpose: number) => {
    const res: any = await api.getAddFormConfig({ purpose })
    formConfig.flagHeavyEdgeVerify = res.data?.flagHeavyEdgeVerify
    formConfig.flagHand = res.data?.flagHand
    formConfig.purpose = purpose
  }

  return {
    formConfig,
    getAddFormConfig,
    setFormConfig,
  }
})
