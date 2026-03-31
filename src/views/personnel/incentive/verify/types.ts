/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 16:43:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 16:21:41
 */
export interface ListSearch {
  current: number
  size: number
  // 审核状态 1:待审核 2:已通过 3:已驳回 4:已撤回
  checkState: number
  // 奖励编号
  awardCode: string
  // 被奖励人
  userId: string
  userIdList: string[]
  // 被奖励人部门
  deptId: string
  deptIdList: string[]
  // 录入方式
  makeWay: number
  // 录入人
  makeUserId: string
  makeUserIdList: string[]
  // 录入日期
  makeDateList: string[]
  // 审核人
  checkUserId: string
  checkUserIdList: string[]
  // 审核时间
  checkDateList: string[]
}

export interface TableRow {
  id: string
  version: number
}
