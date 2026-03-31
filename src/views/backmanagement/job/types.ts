/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 08:03:55
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 08:30:22
 */
export type JobDialogType = 'add' | 'edit'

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
 * 打开职务弹窗参数
 * @export
 * @interface OpenJobDialog
 */
export interface OpenJobDialog {
  id?: number
  type: JobDialogType
}

/**
 * 新增&&更新职务Form
 * @export
 * @interface JobDialogForm
 */
export interface JobDialogForm {
  id?: string
  jobName: string
  jobFlagBond: number
  jobDescribe?: string
}
