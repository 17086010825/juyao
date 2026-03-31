/*
 * @Author: bowen
 * @Date: 2022-11-08 16:45:48
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-16 10:39:27
 * @Description: file content
 */
import { defineStore } from 'pinia'
import {
  dynamicTagList,
  searchBuildingDynamic,
  searchBuildingDynamicFromBatch,
} from '@/api/house/newHouse/detail/dynamic'

/**
 * @description: 房源信息
 * @param {*} defineStore
 * @return {*}
 */
export const useDynamicStore = defineStore('dynamic', () => {
  // 批次和tag的列表
  const tagList = ref<any>({
    batchList: [],
    labelVOList: [],
  })

  const houseId = ref('')
  // 选中的批次 null为全部
  const batch = ref(null)
  // 当前选择的tag
  const activeTag = ref(null)
  // timeline列表
  const list = ref([])
  // 批次数据
  const batchData = ref<any>({})

  /**
   * @description: 获取状态
   * @return {*}
   */
  const getDynamicTagList = async () => {
    const res = await dynamicTagList({ houseId: houseId.value })
    tagList.value = res.data
    batch.value = res.data.batchList[0].optionCode
  }

  /**
   * @description:在全部批次下根据tag获取数据
   * @return {*}
   */
  const getBuildingDynamic = async () => {
    const res = await searchBuildingDynamic({ houseId: houseId.value, type: activeTag.value || 0 })
    list.value = res.data
  }
  /**
   * @description:根据批次获取数据
   * @return {*}
   */
  const getBuildingDynamicFromBatch = async () => {
    const res = await searchBuildingDynamicFromBatch({ houseId: houseId.value, batch: batch.value })
    list.value = res.data.dynamicVOList
    batchData.value = res.data
  }
  return {
    list,
    batchData,
    tagList,
    houseId,
    batch,
    activeTag,
    getDynamicTagList,
    getBuildingDynamic,
    getBuildingDynamicFromBatch,
  }
})
