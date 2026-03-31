/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 11:09:55
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 08:43:12
 */

export type RoleDialogType = 'add' | 'edit'

export type AssignMenuDialogType = 'pc' | 'app'

/**
 * 列表查询条件
 * @export
 * @interface ListSearch
 */
export interface ListSearch {
  current: number
  size: number
}

export interface TableRow {
  id: string
  version: number
}

/**
 * 打开新增&&编辑角色弹窗
 * @export
 * @interface OpenRoleDialog
 */
export interface OpenRoleDialog {
  id?: string
  type: RoleDialogType
}

/**
 *
 * 新增&&编辑角色Form
 * @export
 * @interface RoleDialogForm
 */
export interface RoleDialogForm {
  id?: string
  roleName: string
  roleDesc?: string
}

/**
 *
 * 树形结构
 * @export
 * @interface TreeList
 */
export interface TreeList {
  id: number
  children?: TreeList[]
  type: number
  menuTypeName: string
  title: string
}

export interface OpenAssignMenuDialog {
  type: AssignMenuDialogType
  row: TableRow
}
