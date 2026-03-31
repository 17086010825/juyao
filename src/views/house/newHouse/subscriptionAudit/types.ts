/*
 * @Description: 认购types
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-09 08:58:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 10:57:28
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
  // 报备时间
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
  // 报备时间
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
  // 报备时间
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
  // 报备时间
  workTime: string[]
  // 审核时间
  checkTime: string[]
}
