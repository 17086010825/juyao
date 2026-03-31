export interface TableRow {
  id: string
  version: string
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  /** 审核状态 */
  checkState: number
  /** 单据编号 */
  code: string
  /** 人员id */
  userId: string
  /** 人员idList */
  userIdList: string[]
  /** 部门id */
  deptId: string
  /** 部门idList */
  deptIdList: string[]
  /** 制单人id */
  makeUserId: string
  /** 制单人idList */
  makeUserIdList: string[]
  /** 单据日期 */
  makeTimes: string[]
  /** 在职状态 */
  flagDimission: number
  /** 审核人id */
  checkUserId: string
  /** 审核人idList */
  checkUserIdList: string[]
  /** 审核日期 */
  checkDates: string[]
}
