export interface TableRow {
  /** 主键 */
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  /** 审核状态 */
  checkState: number
  /** 申请人id */
  applyUserId: string
  /** 申请人idList */
  applyUserIdList: []
  /** 申请类型 */
  applyType: number
  /** 申请单号 */
  applyCode: string
  /** 申请日期 */
  applyTimes: string[]
  /** 审核日期 */
  checkDates: string[]
  /** 审核人id */
  checkUserId: string
  /** 审核人idList */
  checkUserIdList: string[]
  /** 交易编号 */
  dealCode: string
  /** 业务项目单 */
  businessVoucherCode: string
}
