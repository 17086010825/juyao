import { dicDataOne } from '@/api/port'

/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-08 13:45:09
 * @Description: file content
 */
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
const useState = () => {
  const searchParams = reactive({
    portName: '',
    portCode: '',
    portSupplier: '',
  })
  /**
   * @description:获取供应商
   * @return {*}
   */
  const get = () => {
    initEnum()
    console.log('🚀 ~ file: useState.ts ~ line 27 ~ get ~ enumMap', enumMap.value['BondEnum'])
  }
  return {
    searchParams,
    getPortSupplierList: get,
    enumMap,
  }
}

export default useState
