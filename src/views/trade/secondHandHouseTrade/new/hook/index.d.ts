/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-31 13:55:09
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-20 21:39:47
 */
declare interface BindValue {
  label: string //字段名
  value?: string // 值
  flagRequired?: 0 | 1 //是否必填
  inputType?: 'input' | 'select' | 'date' | null // 输入框类型
  changeValue?: string
  relationType?: string // 关联类型
  relationField?: string // 关联字段
  code?: string | number
  enumType?: string //枚举label
  dataId: number
  sealFlag?: number // 是否盖章 0 1
  multiple: number // 用来判断是否多选 0 1
  signType: number // 0 甲 1 乙方
  signTypeCode: number
}
// 二手交易编辑页面类型
declare type SecondHandTradeEditPageType =
  | 'edit'
  | 'preview'
  | 'breakOff'
  | 'change'
