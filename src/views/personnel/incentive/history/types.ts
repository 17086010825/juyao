export interface TableRow {
  id: string
  version: number
}
export interface ListSearch {
  current: number
  size: number
  // 奖励编号
  awardCode: string
  // 被奖励人
  userId: string
  userIdList: string[]
  // 被奖励人部门
  deptId: string
  deptIdList: string[]
  // 发放状态
  grantState: number
  // 审核状态
  checkState: number
  // 录入方式
  makeWay: number
  // 录入人
  makeUserId: string
  makeUserIdList: string[]
  // 录入日期
  makeDateList: string[]
}

export interface InventiveDetailList {
  id: string
  userId: string
  userIds: string[]
  idCard: string
  awardItem: string
  awardSum: string
  remark: string
}

export interface InventiveDialogForm {
  brokerWageAwardList: InventiveDetailList[]
}

export interface UpdateInventiveForm {
  id: string
  userIdList: string[]
  userId: string
  idCard: string
  awardItem: number
  awardSum: string
  remark: string
  version: number
}
