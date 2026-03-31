export interface TableRow {
  id: string
  version: number
}

export interface PerformanceCycleSearch {
  current: number
  size: number
  // 批次号
  batchNumber: string
}

export interface CreateWeekBatchForm {
  id?: string
  version?: number
  /** 开始日期 */
  startDate: string
  /** 结束日期 */
  endDate: string
  /** 系统时间 */
  startDateMin?: string
  /** 是否存在开始日期(系统返回的) */
  flagLock?: number
}

export interface CreateCycleRuleForm {
  /** 周期类型 */
  ruleType: number
  /** 起始日 */
  periodDays: number | string
}
