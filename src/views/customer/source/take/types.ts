/*
 * @Description: 带看
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 16:14:25
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-25 11:07:03
 */
export interface TableRow {
  id: string
  version: number
}

export interface TakeTabSecondSearch {
  current: number
  size: number
  sort: string
  // 需求id
  demandId: string
  // 客源id
  guestId: string
  // 客源模糊搜搜
  guestInfo: string
  // 小区名称
  villageName: string
  // 带看经纪人
  createByList: string[]
  createByLists: string[]
  // 房主确认
  landlordConfirm: number
  // 客户确认
  guestConfirm: number
  // 房评
  isHaveComment: number
  // 带看时间
  lookTime: string[]
}

export interface TakeTabRentSearch {
  // 需求id
  demandId: string
  // 客源id
  guestId: string
  // 客源信息
  guestInfo: string
  current: number
  size: number
  // 小区id
  villageName: string
  // 带看经纪人
  createByList: string[]
  createByLists: string[]
  // 房主确认
  landlordConfirm: number
  // 客户确认
  guestConfirm: number
  // 房评
  isHaveComment: number
  // 带看时间
  lookTime: string[]
}

export interface WriteEvaluateForm {
  lookId: string
  houseId: string
  guestId?: string
  commentRemark: string
  version: number
}
export interface WriteFeedbackForm {
  id: string
  version: number
  houseId: string
  lookRemark: string
}

export interface WriteSecondFeedbackForm {
  id: string
  houseId: string
  lookRemark: string
  version: number
}
