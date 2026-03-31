export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  // 交款编号
  paymentCode: string
  // 交款人
  userId: string
  userIdList: string[]
  // 交款人部门
  deptId: string
  deptIdList: string[]
  // 状态
  reconciliationState: number
  // 交款方式
  paymentWay: number
  // 对账人
  reconciliationUserId: string
  reconciliationUserIdList: string[]
  // 对账日期
  reconciliationDateList: string[]
}

export interface ReconciliationForm {
  id: string
  version: number
}
export interface ReconciliationFailForm {
  id: string
  failReason: string
  version: number
}
