/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-15 14:12:10
 * @Description: file content
 */

import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()

const useState = () => {
  const portSupplier = ref()
  const dialogParams = reactive({
    rejectVisible: false,
    rejectId: null,
    importData: false,
    adoptDialog: false,
  })
  const searchParams = reactive({
    // 搜索参数
    applyCode: '',
    chargeNo: '',
    deductionType: '',
    portBind: '',
    portCode: '',
    portName: '',
    portSupplier: '',
    startQueryDate: '',
    endQueryDate: '',
    startCheckStatusDate: '',
    endCheckStatusDate: '',
    startVerifyDate: '',
    endVerifyDate: '',
    userName: '',
    verifyStatus: '',
    checkStatusDate: '',
    fractureRemind: '',
  })
  return {
    portSupplier,
    searchParams,
    dialogParams,
  }
}

export default useState
