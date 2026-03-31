/*
 * @Description: 约看记录types
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 08:14:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 08:35:34
 */
export interface BookedTabSecondSearch {
  // 需求id
  demandId: string
  current: number
  sort: string
  size: number
  // 客户名称&电话
  guestInfo: string
  // 小区名称
  villageName: string
  // 约看经纪人
  createByList: string[]
  createByLists: string[]
  // 状态
  status: number
  // 约看时间
  reservationTime: string[]
}

export interface BookedTabRentSearch {
  current: number
  size: number
  // 客户名称&电话
  guestInfo: string
  // 小区名称
  villageName: string
  // 约看经纪人
  createByList: string[]
  createByLists: string[]
  // 状态
  status: number
  // 约看时间
  reservationTime: string[]
}

export interface TableRow {
  id: string
  version: number
}
