/*
 * @Description: 合作客Types
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 11:26:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 09:34:52
 */
export interface TableRow {
  id: string
  version: number
}

export interface TabPoolSearch {
  current: number
  size: number
  sort: string
  // 客源
  guestInfo: string
  // 客户意愿
  demandLevel: number[]
  // 需求类型
  demandType: number[]
  // 发起人id
  publisherBrokerId: string[]
  publisherBrokerIds: string[]
  // 状态
  status: number[]
  // 发起时间
  publisherTime: string[]
}

export interface InviteSelectForm {
  // guestId: string
  // achievementRatio: string
  receiverType: number
  checkedReceiverIds: string[]
  receiverIds: string[]
  // remark: string
  // version: number
}

export interface TabInitiatedSearch {
  current: number
  size: number
  sort: string
  // 客源
  guestInfo: string
  // 客户意愿
  demandLevel: number[]
  // 需求类型
  demandType: number[]
  // 状态
  status: number[]
  // 发起时间
  publisherTime: string[]
}

export interface TabAcceptedSearch {
  current: number
  size: number
  // 客源
  guestInfo: string
  // 客户意愿
  demandLevel: number[]
  // 需求类型
  demandType: number[]
  // 发起人id
  publisherBrokerId: string[]
  publisherBrokerIds: string[]
  // 维护情况
  maintenance: number
  // 接受时间
  receiverTime: string[]
}

export interface GoOnInviteForm {
  id: string
  version: number
  receiverIds: string[]
}
