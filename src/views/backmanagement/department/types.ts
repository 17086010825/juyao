/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-30 11:21:00
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-29 18:13:38
 */

export type OpenDeptDialogType = 'add' | 'add-child' | 'edit'

export type OpenMoveDialogType = 'single' | 'batch'

/**
 * 列表查询
 * @export
 * @interface ListSearch
 */
export interface ListSearch {
  id: string
  deptName?: string
  deptType?: string
  deptDate?: string
  deptStartTime?: string
  deptStartTimeEnd?: string
}

/**
 * 新增、新增下级、编辑部门：弹窗
 * @export
 * @interface OpenDeptDialog
 */
export interface OpenDeptDialog {
  id?: string
  type: OpenDeptDialogType
  row?: DeptDialogForm
}

/**
 *
 * 新增、新增下级、编辑部门
 * @export
 * @interface DeptDialogForm
 */
export interface DeptDialogForm {
  id?: string
  deptName: string
  pids: string[]
  pid: string
  deptType: number
  // deptNature: number
  deptStartTime: string
  deptOrd: number
  deptProvince: number
  deptCity: number
  deptArea: number
  deptAddress: string
  deptCoordinate: string
  deptDirectorIds: string[]
  deptDirectorId: string
  deptPhone: string
  deptAllName: string
  version: number
  deptParentName: string
}

/**
 * 选择成员：弹窗
 * @export
 * @interface OpenChooseMemberDialog
 */
export interface OpenChooseMemberDialog {
  id?: string
  deptName: string
}

/**
 *
 * 部门移动：弹窗
 * @export
 * @interface OpenMoveDialog
 */
export interface OpenMoveDialog {
  ids?: string[]
  row?: TableRow
  type: OpenMoveDialogType
}

/**
 * 部门移动参数
 * @export
 * @interface SaveMoveParams
 */
export interface SaveMoveParams {
  deptId: string
  newPid: string
  isLeaf: number
}

/**
 * 打开地图：弹窗
 *
 * @export
 * @interface OpenMapDialog
 */
export interface OpenMapDialog {
  id?: null
}

/**
 *闭店参数
 * @export
 * @interface SaveCloseForm
 */
export interface SaveCloseForm {
  id: string
  version: number
  deptStartTime: string
}

/**
 * 复开请求参数
 * @export
 * @interface deptRestartForm
 */
export interface SaveRestartForm {
  id: string
  version: number
  deptStartTime: string
}

/**
 * 列表row
 * @export
 * @interface TableRow
 */
export interface TableRow {
  // 唯一标识id
  id: string
  // 父级部门
  pid: string
  // 是否为叶子节点
  isLeaf: number
  // 版本
  version: number
  // 开业时间
  deptStartTime: string
}
