/*
 * @Author: bowen
 * @Date: 2022-09-29 13:42:07
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-29 13:44:51
 * @Description: 费用编码
 */

import { costCodeList } from '@/api/cost'

/**
 * @description:费用编码
 * @return {*}
 */
const useCostCode = () => {
  const data = ref([])
  const total = ref(0)
  const get = () => {
    costCodeList({
      current: 1,
      // debitNumber: this.costCode.debitNumber,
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
