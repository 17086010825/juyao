export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  /** 员工姓名id */
  shareUserId: string
  /** 员工姓名idList */
  shareUserIdList: string[]
  /** 周期批次 */
  settlePeriodNumbers: string
  /** 状态 */
  settleType: number
  /** 部门id */
  shareDeptId: string
  /** 部门idList */
  shareDeptIdList: string[]
  /** 在职状态 */
  flagDimission: number
  /** 正负工资 */
  salaryState: number
  /** 结算时间 */
  settleTimes: string[]
  /** 发放时间 */
  giveDates: string[]
}

export interface SettlementDialogForm {
  id: string
  list: string[]
}
