export interface TableRow {
  id: string
}

export interface TokenConfig {
  /** 业务类型 */
  businessType: number
  /** 方向code */
  direction: string
  /** 方向Name */
  directionName?: string
  /** 摘要 */
  abstractDesc: number
  /** 备注 */
  remark: string
  /** 组合后(摘要+备注) */
  setAbstractDesc: string
  /** 科目编码 */
  account: number
  /** 科目状态code */
  accountStatus: number
  // /** 科目状态名称 */
  // accountStatusName?: string
  /** 是否锁定维度 */
  isLockDimension: number
  /** 科目维度 */
  setDimension: string
  /** 启用状态 */
  isEnable: number
}

export interface TokenConfigForm {
  id: string
  list: TokenConfig[]
}
