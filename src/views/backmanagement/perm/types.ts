/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 14:34:48
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-30 11:29:56
 */

/**
 * 列表查询参数
 * @export
 * @interface ListSearch
 */
export interface ListSearch {
  current: number
  size: number
}

export type PermDialogType = 'add' | 'edit'

export type AssignPermDialogType = 'pc' | 'app'

/**
 * 表格Row
 * @export
 * @interface TableRow
 */
export interface TableRow {
  id: string
  permName: string
  version: number
}

/**
 * 编辑数据权限弹窗
 * @export
 * @interface OpenPermDialog
 */
export interface OpenPermDialog {
  id?: number
  type: string
  row?: TableRow
}

/**
 * 新增、更新数据权限
 * @export
 * @interface PermDialogForm
 */
export interface PermDialogForm {
  id: string
  permName: string
  permDescribe: string
  version: number
}

export interface MenuTreeTypeDatas {
  // 子类型 枚举 PermDataTypeEnum 公盘、私盘
  permDataType: number
  // 权限类型 array 枚举 PermDataEnum 所有 本人 本店
  dataPermTypes: string[]
  // 选择的部门数据 array
  permDeptIds: string[]
  // 选择的选择的商圈数据
  permAreaCodes: string[]
  // 选择的楼盘编码数据
  permNewHouseCodes: string[]
  // 选择的商户编码数据
  permCompanyCodes: string[]
}

/**
 *
 * 菜单树形结构
 * @export
 * @interface MenuTree
 */
export interface MenuTree {
  id: number
  parentId: string
  children?: MenuTree[]
  flagLeaf: number
  menuType: number
  name: string
  permCode: string
  permDataType: number
  title: string
  typeDatas: MenuTreeTypeDatas[]
  version: number
}

/**
 *
 * 部门树形结构
 * @export
 * @interface DeptTree
 */
export interface DeptTree {
  id: number
  parentId: string
  children?: DeptTree[]
  menuTypeName: string
  title: string
  menuType: number
}

/**
 * 保存数据权限分配
 * @export
 * @interface CheckedList
 */
export interface CheckedList {
  datePermTypes: string[]
  dataPermIds: string[]
  permissionId: string
}

export interface PermDatePerms {
  permDataType: number
  dataPermTypes: string[]
  permDeptIds: string[]
  permAreaCodes: string[]
  permNewHouseCodes: string[]
  permCompanyCodes: string[]
}

/**
 * 保存数据权限分配
 * @export
 * @interface SaveAssignPerm
 */
export interface SaveAssignPerm {
  // 菜单id
  permId: string
  datePerms: PermDatePerms
}

export interface OpenAssignPermDialog {
  type: AssignPermDialogType
  row: TableRow
}
