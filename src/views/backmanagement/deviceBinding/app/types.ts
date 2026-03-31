/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-14 13:35:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 08:50:24
 */
export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  checkStatus: number
  // 申请人
  registerUserId: string
  registerUserIdList: string[]
  // 所属部门
  registerDeptId: string
  registerDeptIdList: string[]
  // 登录账号
  registerUserName: string
  // 手机号
  appPhone: string
  // 设备码
  appDeviceCode: string
  // 申请时间
  registerDate: string[]
  // 审核日期
  checkDate: string[]
  // 审核人
  checkUserId: string
  checkUserIdList: string[]
}
