/*
 * @Description: 菜单管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-27 09:50:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-24 15:15:49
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

export interface MenuDialogForm {
  id: string
  parentId: string
  menuType: number
  title: string
  perm: string
  appFlagReturn: number
  icon: string
  iconSelect: string
  color: string
  colorSelect: string
  ord: number
  flagHandle: number
  permDataType: number
  flagDataPerm: number
  version: number
}
