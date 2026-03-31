/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-11-10 13:14:46
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-11-11 10:20:03
 */
export interface ListItem {
  name: string
}

export interface ListQuery {
  size: number
  current: number
  sort: number
  configName: string
  configItemType: string
  configItemChildType: string
  configStatus: number
}

export interface State {
  total: number
  list: Partial<ListItem>[]
  listQuery: Partial<ListQuery>
}

// 审批节点
export interface Node {
  nodeType: 0 | 1 | 2 //审批人(节点类型)：0 指定人 1 发起人主管 2 角色
  nodeOrd: number // 节点顺序
  nodeName: string //节点名称
  nodeAssigneeIds: string[] // 参与者id集合
  nodeAssigneeIdsName: string //参与者name集合
}

// 条件节点
export interface Condition {
  id?: any
  configId?: any
  conditionType?: number // 条件类型(枚举) 1 所属楼盘 2申请人 3 申请人部门
  conditionName?: string // 条件名称
  contentIds?: string[] // 条件值id
  contentIdsName?: string // 条件值id 对应名称
  /**自己用的*/
  conditionCodeName?: string
}

// 条件审批节点
export interface Conditions {
  flagPocket: boolean // 是否兜底 0否1是
  ord: number // 排序
  nodes: Node[] // 流程节点
  configId?: number // 流程定义id
  conditions: Condition[] // 条件明细列表
  conditionName?: string
}
