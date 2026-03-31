/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-29 14:12:20
 * @Description: file content
 */
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const useState = () => {
  const searchParams = reactive({
    payDateStart: '',
    payDateEnd: '',
    checkStatus: '',
    portSupplier: '',
  })
  /**
   * @description:获取供应商
   * @return {*}
   */
  const get = () => {
    initEnum()
  }
  return {
    searchParams,
    getPortSupplierList: get,
    enumMap,
  }
}

export default useState
