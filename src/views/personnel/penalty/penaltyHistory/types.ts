/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-31 15:17:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 21:23:50
 */
export interface ListSearch {
  current: number
  size: number
  // 罚款编号
  fineCode: string
  // 被罚款人
  userId: string
  userIdList: string[]
  // 被罚款人部门
  deptId: string
  deptIdList: string[]
  // 交款状态
  paymentType: number
  // 交款方式
  paymentWay: number
  // 录入方式
  makeWay: number
  // 录入人
  makeUserId: string
  makeUserIdList: string[]
  // 录入日期
  makeDateList: string[]
}

export interface PenaltyDetailList {
  id: number
  userId: string
  userIds: string[]
  idCard: string
  fineItem: string
  fineSum: number
  paymentWay: number
  remark: string
}

export interface PenaltyDialogForm {
  list: PenaltyDetailList[]
}

export interface TableRow {
  id: string
  version: number
}

export interface UpdatePenaltyDialogForm {
  id: string
  userIdList: string[]
  userId: string
  idCard: string
  fineItem: number
  fineSum: string
  paymentWay: number
  remark: string
  version: number
}

export interface BatchPenaltyList {
  id: string
  userName: string
  deptName: string
  idCard: string
  fineItemName: string
  fineSum: string
  // 交款银行
  paymentBankId: string
  paymentBankName: string
  // 流水号
  paymentNumber: string
  // 备注
  paymentRemark: string
}

export interface BatchPenaltyForm {
  list: BatchPenaltyList[]
}
