/*
 * @Description: 工资处理申请
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 21:53:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 08:31:03
 */
export interface TableRow {
  id: string
  version: number
}

export interface ListSearch {
  current: number
  size: number
  sort: string
  /** 申请人id */
  applyUserId: string
  /** 申请人idList */
  applyUserIdList: string[]
  /** 状态 */
  checkState: number
  /** 申请单号 */
  applyCode: string
  /** 申请类型 */
  applyType: number
  /** 申请日期 */
  applyTimes: string[]
  /** 交易编号 */
  dealCode: string
  /** 业务项目单 */
  businessVoucherCode: string
}
