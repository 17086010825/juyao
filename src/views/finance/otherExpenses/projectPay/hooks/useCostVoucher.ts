/*
 * @Author: bowen
 * @Date: 2022-09-29 10:56:43
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-29 11:00:27
 * @Description: file content
 */

import { costVoucherOther as costVoucher } from '@/api/cost'

/**
 * @description: 获取单据编号和时间
 * @return {*}
 */
const useCostVoucher = () => {
  const data = ref({
    voucherCode: '-',
    voucherTime: '-',
  })
  const get = () => {
    costVoucher().then((res) => {
      data.value = res.data
    })
  }
  return {
    costVoucherData: data,
    getCostVoucher: get,
  }
}
export default useCostVoucher
