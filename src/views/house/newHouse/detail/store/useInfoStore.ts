/*
 * @Author: bowen
 * @Date: 2022-10-27 09:32:23
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-07 10:28:44
 * @Description: 房源详情信息store
 */
import { defineStore } from 'pinia'
import { newHouseDetail } from '@/api/house/newHouse/list'

/**
 * @description: 房源信息
 * @param {*} defineStore
 * @return {*}
 */
export const useInfoStore = defineStore('info', () => {
  const houseInfo = ref<any>({
    itemList: [],
  })

  const houseId = ref('')

  const getHouseInfo = () => {
    newHouseDetail({ id: houseId.value }).then((res) => {
      if (res.code === 200) {
        houseInfo.value = res.data
      }
    })
  }
  return {
    houseInfo,
    houseId,
    getHouseInfo,
  }
})
