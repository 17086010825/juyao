/*
 * @Description: 菜单管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 10:26:05
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-27 09:47:53
 */

export type MenuDialogType = 'add' | 'add-child' | 'edit'

/**
 * 打开菜单弹窗参数
 * @export
 * @interface MenuDialogType
 */
export interface OpenMenuDialog {
  id?: number
  type: MenuDialogType
}

/**
 * 新增一级菜单
 * @export
 * @interface AddMenu
 */
export interface AddMenu {
  menuType: number
  title: string
  name?: string
  path?: string
  component?: string
  redirect?: string
  perm?: string
  icon?: string
  ord?: number
  flagHandle?: number
  permSign?: string
}

/**
 * 新增下级菜单
 * @export
 * @interface AddChildMenu
 */
export interface AddChildMenu {
  parentId: number
  menuType: number
  title: string
  name?: string
  path?: string
  component?: string
  redirect?: string
  perm?: string
  icon?: string
  ord?: number
  flagHandle?: number
  permSign?: string
}

/**
 * 编辑菜单
 * @export
 * @interface EditMenu
 */
export interface EditMenu {
  id: number
  menuType: number
  title: string
  name?: string
  path?: string
  component?: string
  redirect?: string
  perm?: string
  icon?: string
  ord?: number
  flagHandle?: number
  permSign?: string
}
