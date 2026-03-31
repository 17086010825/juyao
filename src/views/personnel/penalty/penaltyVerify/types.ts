export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  // 审核状态
  checkState: number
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
  // 审核人
  checkUserId: string
  checkUserIdList: string[]
  // 审核时间
  checkDateList: string[]
}
