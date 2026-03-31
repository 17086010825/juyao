/*
 * @Description: 到访审核 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 13:17:47
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 15:36:13
 */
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
  // 部门
  deptId: string[]
  deptIds: string[]
  // 到访
  workTime: string[]
  // 审核时间
  checkTime: string[]
}

export interface TabPendingSearch {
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
  // 部门
  deptId: string[]
  deptIds: string[]
  // 到访
  workTime: string[]
}

export interface TabPassedSearch {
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
  // 部门
  deptId: string[]
  deptIds: string[]
  // 到访
  workTime: string[]
  // 审核时间
  checkTime: string[]
}

export interface TabRejectedSearch {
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
  // 部门
  deptId: string[]
  deptIds: string[]
  // 到访
  workTime: string[]
  // 审核时间
  checkTime: string[]
}
