export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  /** 发放批次号 */
  grantNumber: string
  /** 发放状态 */
  grantType: number
  /** 员工姓名id */
  shareUserId: string
  /** 员工姓名idList */
  shareUserIdList: string[]
  /** 部门id */
  shareDeptId: string
  /** 部门idList */
  shareDeptIdList: string[]
  /** 在职状态 */
  flagDimission: number
  /** 结算批次号 */
  settleNumber: string
  // 发放日期
  grantSearchDate: string[]
}

export interface ChangePayeeBankForm {
  id: string
  version: number
  bankId: string
}

export interface UploadReceiptForm {
  id: string
  version: number
  fileList: string[]
}
