export interface TableRow {
  id: string
  version: string
}

export interface ListSearch {
  current: number
  size: number
  sort: string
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
}

export interface AddRetrieveForm {
  /** 人员id */
  userId: string
  userIdList: string[]
  /** 结算方式 */
  settleModes: number
  /** 银行id */
  bankId: number
  /** 银行名称 */
  bankMsg: string
  /** 银行卡号 */
  bankCard: string
  /** 交款金额 */
  paySum: string
  /** 流水号 */
  serialNumber: string
  /** 备注 */
  remark: string
}
