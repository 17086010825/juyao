/*
 * @Description: 新房业务记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-16 08:45:50
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 16:43:23
 */
export interface HistorySearch {
  current: number
  size: number
  sort: string
  // 需求id
  demandId: string
  // 楼盘
  houseName: string
  // 客源
  guestInfo: string
  // 看房人
  watcherInfo: string
  // 经纪人
  reportBrokerId: string[]
  reportBrokerIds: string[]
  // 状态
  auditStatus: number[]
  // 时间
  workStatus: number
  workTime: string[]
}

export interface TableRow {
  id: string
  auditStatus?: number
  type: number
  version: number
}

export interface ConfirmVisitForm {
  id: string
  taskId: string
  visitTime: string
  // imgList: string[]
  visitUrl: string[]
}

export interface SubscribeForm {
  id: string
  taskId: string
  guestName: string
  guestSex: number
  guestTel: string
  guestIdCard: string
  guestAddress: string
  houseName: string
  tungNo: string
  tungUnit: string
  houseNo: string
  numBedroom: string
  numLivingRoom: string
  numKitchen: string
  numRestRoom: string
  numBalcony: string
  area: string
  totalPrice: string
  price: string
  payType: number
  depositPrice: string
  commissionRulesId: string
  remark: string
  subscriptionUrl: string[]
  version: number
}
