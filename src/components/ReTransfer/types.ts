/*
 * @Description: ChooseTransferMemberType
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-19 13:30:51
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-29 16:03:54
 */

/**
 * data数据结构
 * @export
 * @interface TransferDataType
 */
export interface TransferDataType {
  id: string
  searched: boolean
  checked: boolean
  rightSearched: boolean
}

/**
 * 右侧展示字段数据结构
 * @export
 * @interface TransferColumnsType
 */
export interface TransferColumnsType {
  label: string
  prop: string
  width: number
  checked: boolean
  search: boolean
}
