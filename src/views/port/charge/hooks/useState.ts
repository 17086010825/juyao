/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-08 15:23:01
 * @Description: file content
 */

import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()

const useState = () => {
  const searchParams = reactive({
    portCode: '',
    portName: '',
    portSupplier: '',
    portBind: '',
    deductionUserName: '',
    checkStatus: '',
    applyCode: '',
    chargeNo: '',
    chargeCheck: '',
    chargeType: '',
    startDate: '',
    endDate: '',
    dateStart: '',
    dateEnd: '',
    checkDateStart: '',
    checkDateEnd: '',
  })
  const pay = reactive({
    visible: false,
    loading: false,
    id: '',
    version: 0,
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
    pay,
    enumMap,
  }
}

export default useState
