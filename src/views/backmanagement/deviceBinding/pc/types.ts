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
  // 申请时间
  registerDate: string[]
  // Mac地址
  registerMac: string
  // 所在部门
  macDeptId: string
  macDeptIdList: string[]
  // 审核日期
  checkDate: string[]
  // 审核人
  checkUserId: string
  checkUserIdList: string[]
}
