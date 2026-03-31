/*
 * @Description: 审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 13:38:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-22 12:56:17
 */
export interface TableRow {
  id: string
  recordId: string
  version: number
}

export interface InvalidTabAllSearch {
  current: number
  size: number
  checkStatus: number
  // 客源id
  guestInfo: string
  // 需求类型
  demandType: number[]
  // 申请人
  brokerId: string[]
  brokerIds: string[]
  // 申请人部门
  brokerDeptId: string[]
  brokerDeptIds: string[]
  // 无效原因
  invalidType: number
  // 申请时间
  invalidApplyTime: string[]
  // 审核时间
  invalidAuditTime: string[]
}
export interface InvalidTabWaitSearch {
  current: number
  size: number
  checkStatus: number
  // 客源
  guestInfo: string
  // 需求类型
  demandType: number[]
  // 申请人
  brokerId: string[]
  brokerIds: string[]
  // 申请人部门
  brokerDeptId: string[]
  brokerDeptIds: string[]
  // 无效原因
  invalidType: number
  // 申请时间
  invalidApplyTime: string[]
}
export interface InvalidTabPassSearch {
  current: number
  size: number
  checkStatus: number
  // 客源id
  guestInfo: string
  // 需求类型
  demandType: number[]
  // 申请人
  brokerId: string[]
  brokerIds: string[]
  // 申请人部门
  brokerDeptId: string[]
  brokerDeptIds: string[]
  // 无效原因
  invalidType: number
  // 申请时间
  invalidApplyTime: string[]
  // 审核时间
  invalidAuditTime: string[]
}
export interface InvalidTabRejectSearch {
  current: number
  size: number
  checkStatus: number
  // 客源id
  guestInfo: string
  // 需求类型
  demandType: number[]
  // 申请人
  brokerId: string[]
  brokerIds: string[]
  // 申请人部门
  brokerDeptId: string[]
  brokerDeptIds: string[]
  // 无效原因
  invalidType: number
  // 申请时间
  invalidApplyTime: string[]
  // 审核时间
  invalidAuditTime: string[]
}
