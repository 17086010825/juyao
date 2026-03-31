export interface TableRow {
  id: string
  version: number
}
export interface ListSearch {
  current: number
  size: number
  // 交款编号
  paymentCode: string
  // 罚款编号
  BBBBB: string
  // 交款人
  userId: string
  userIdList: string[]
  // 交款人部门
  deptId: string
  deptIdList: string[]
  // 状态
  reconciliationState: number
  // 交款方式
  paymentType: number
  // 录入人
  makeUserId: string
  makeUserIdList: string[]
  // 录入日期
  makeDateList: string[]
}

export interface EditPaymentForm {
  id: string
  userName?: null
  deptName?: null
  paymentBankId: number
  paymentBankName: string
  paymentNumber: string
  paymentRemark: string
  version: number
}
