/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-09 10:25:17
 * @Description: file content
 */

import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()

const useState = () => {
  const portSupplierList = ref()
  const portSupplier = ref([])
  const searchParams = reactive({
    queryDate: '',
    portSupplier: '',
  })
  /**
   * @description:获取供应商
   * @return {*}
   */
  // 获取供应商
  const getPortSupplier = () => {
    initEnum()
  }
  return {
    portSupplierList,
    portSupplier,
    searchParams,
    getPortSupplierList: getPortSupplier,
    enumMap,
  }
}

export default useState
