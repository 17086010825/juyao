/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-08 13:44:55
 * @Description: file content
 */

import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    applyVerifyCheck: '',
    checkStatus: '',
    dateEnd: '',
    dateStart: '',
    checkDateStart: '',
    checkDateEnd: '',
    deductionType: '',
    deductionUserName: '',
    portBind: '',
    userName: '',
    portCode: '',
    portName: '',
    portSupplier: '',
    portType: '',
    applyDeptList: [],
    subDeptList: [],
    userIdList: [],
    userIdList2: [],
    checkUserIdList: [],
    examineStatus: '',
    applyCode: '',
    fractureRemind: '',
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
