/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 14:49:47
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 15:11:14
 */
// export type AllocationDialogType = 'single' | 'batch'

// export type WriteFollowDialogType = 1 | 2 | 3 | 4 | 5

export interface TableRow {
  id: string
  version: number
}

export interface TabAllSearch {
  current: number
  size: number
  // 审核状态 1：待审核 2：已审核 3：已驳回
  status: number
  // 报备楼盘
  houseName: string
  // 看房人
  watcherInfo: string
  // 经纪人
  brokerId: string[]
  brokerIds: string[]
  // 报备时间
  workTime: string[]
  // 审核时间
  checkTime: string[]
}
