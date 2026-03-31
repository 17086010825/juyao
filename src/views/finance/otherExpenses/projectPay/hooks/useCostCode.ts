/*
 * @Author: bowen
 * @Date: 2022-09-29 13:42:07
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 08:31:48
 * @Description: 项目编码
 */

import { menuList } from '@/api/cost'

/**
 * @description:编码hook
 * @return {*}
 */
const useCostCode = () => {
  const data = ref([])
  const total = ref(0)
  const get = () => {
    menuList({
      current: 1,
      size: 999,
    }).then((res) => {
      if (res.code === 200) {
        data.value = res.data
        total.value = res.total
      }
    })
  }
  return {
    costCodeList: data,
    getCostCode: get,
  }
}
export default useCostCode
