/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-16 15:20:07
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-30 11:20:51
 */
// declare type ListSearchType = {
//   current: number
//   size: number
//   deptName?: string
//   deptType?: string
//   date?: string
// }

/**
 * DeptDialog props=>type
 */
declare type DeptDialogType = 'add' | 'add-child' | 'edit'

/**
 * @interface DeptTableRowType 部门管理Table row
 */
declare interface DeptTableRowType {
  id: number
}

/**
 * @interface DeptVillageListType
 */
declare interface DeptVillageListType {
  key: number
  village: []
}
