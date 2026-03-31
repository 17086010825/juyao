/*
 * @Description: 跟进记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 14:05:09
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-27 14:14:34
 */
export interface TableRow {
  id: string
  version: number
}

export interface FollowRecordSearch {
  current: number
  size: number
  sort: string
  guestId?: string
  demandId?: string
  // 客户名称
  guestName: string
  // 客户电话
  guestTel: string
  // 跟进方式
  followType: number
  // 跟进人
  followBroker: string[]
  followBrokers: string[]
  // 跟进时间
  followTime: string[]
}
