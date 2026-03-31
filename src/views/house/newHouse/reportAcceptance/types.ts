/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-30 15:17:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 09:02:36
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
  // 报备楼盘
  houseName: string
  // 看房人
  watcherInfo: string
  // 报备经纪人
  brokerId: string[]
  brokerIds: string[]
  // 报备部门
  deptId: string[]
  deptIds: string[]
  // 报备时间
  workTime: string[]
  // 受理时间
  checkTime: string[]
}

export interface TabAcceptedSearch {
  current: number
  size: number
  // 报备楼盘
  houseName: string
  // 看房人
  watcherInfo: string
  // 报备经纪人
  brokerId: string[]
  brokerIds: string[]
  // 报备部门
  deptId: string[]
  deptIds: string[]
  // 报备时间
  workTime: string[]
  // 受理时间
  checkTime: string[]
}

// 受理参数
export interface AcceptForm {
  id: string
  partners: number
  version: number
}
export interface ReportAttentionForm {
  id: string
  remark: string
  remarkUrl: string[]
  version: number
}
