/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-05 16:15:21
 * @Description: file content
 */

import { dicDataOne } from '@/api/port'

const useState = () => {
  const portSupplierList = ref()
  // 签订日期
  const signingDateString = reactive({
    max: '',
    min: '',
  })
  const defaultParams = () => {
    return {
      atelephone: '', // 甲方联系电话
      contractCode: '', // 合同编号
      firstParty: '', // 甲方姓名
      // userIdList: [],
      userIds: [],
      // userId: '', // 仅供前端查看
      store: '',
      depId: '',
      qStartDate: '',
      qEndDate: '',
      lStartDate: '',
      lEndDate: '',
      toExamine: '',
      toExamineInter: 2,
      depParentId: '',
      deptName: '',
      signingDates: [],
    }
  }
  const searchParams = reactive(defaultParams())
  const searchState = reactive({
    dateFlag: false,
    deptFlag: false,
    currentCheckStatus: -1,
    dialogType: '',
    updateId: '',
  })

  return {
    portSupplierList,
    searchParams,
    searchState,
    signingDateString,
    defaultParams,
  }
}

export default useState
