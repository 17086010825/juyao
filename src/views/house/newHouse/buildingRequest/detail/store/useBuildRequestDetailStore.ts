/*
 * @Author: bowen
 * @Date: 2022-11-01 09:26:29
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-11 10:33:36
 * @Description:详情store
 */
import { defineStore } from 'pinia'
import { buildingRequestDetail } from '@/api/house/newHouse/buildingRequest/list'

export const useBuildRequestDetailStore = defineStore('buildRequestDetail', () => {
  const data = ref<any>([])

  const id = ref('')

  const getData = async () => {
    const res: any = await buildingRequestDetail({ id: id.value })
    data.value = res.data
  }

  return {
    data,
    id,
    getData,
  }
})
