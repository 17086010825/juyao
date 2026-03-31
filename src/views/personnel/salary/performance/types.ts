export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  /** 分成人id */
  shareUserId: string
  /** 分成人idList */
  shareUserIdList: string[]
  /** 交易编号 */
  dealCode: string
  /** 业务项目单 */
  businessVoucherCode: string
  /** 业绩批次号 */
  periodPNumber: string
  /** 状态 */
  performanceState: number
  /** 交易类型 */
  dealType: number
  /** 工资类型 */
  projectType: number
  /** 付款方式 */
  paymentMethod: number
  /** 分成人部门id */
  shareDeptId: string
  /** 分成人部门idList */
  shareDeptIdList: string[]
  /** 职务 */
  sharePostId: number
  // 符合发放日期
  KKKKK: string[]
  // 发放日期
  LLLLL: string[]
  // 业务项目单创建时间
  MMMMM: string[]
}

export interface ConvertList {
  /** 主键 */
  infoId: number
  /** 姓名 */
  shareUserName: string
  /** 工资 */
  wage: string
  /** 交易编号 */
  dealCode: string
  /** 业务项目单编号 */
  businessVoucherCode: string
  /** 转出金额 */
  operateSum: string
  /** 接收人id */
  acceptUserId: string
  /** 接收人idList */
  acceptUserIdList: string[]
  /** 互转理由 */
  applyCause: string
  /** 申请类型 */
  applyType: number
}

export interface NotGrantList {
  /** 主键 */
  infoId: number
  /** 姓名 */
  shareUserName: string
  /** 工资 */
  wage: string
  /** 交易编号 */
  dealCode: string
  /** 业务项目单编号 */
  businessVoucherCode: string
  /** 理由 */
  applyCause: string
  /** 申请类型 */
  applyType: number
}

export interface ConvertDialogForm {
  list: ConvertList[]
}

export interface GrantList {
  /** 主键 */
  infoId: number
  /** 姓名 */
  shareUserName: string
  /** 工资 */
  wage: string
  /** 交易编号 */
  dealCode: string
  /** 业务项目单编号 */
  businessVoucherCode: string
  /** 理由 */
  applyCause: string
  /** 申请类型 */
  applyType: number
}
export interface GrantDialogForm {
  id?: string
  version: number
  list: GrantList[]
}

export interface RejectList {
  id: number
  userName: string
  salary: string
  code: string
  code1: string
  remark: string
}
export interface RejectDialogForm {
  id?: string
  version: number
  list: RejectList[]
}
