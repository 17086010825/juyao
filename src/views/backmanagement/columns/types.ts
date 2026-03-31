/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-27 14:32:06
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-27 16:37:45
 */

/**
 * 检索条件
 * @export
 * @interface ListSearch
 */
export interface ListSearch {
  type: string
}

/**
 * 新增配置项
 * @export
 * @interface SaveColumns
 */
export interface SaveColumns {
  fieldName: string
  fieldLabel: string
  ord: number
  width: number
  enable: number
  required: number
}

/**
 * 批量更新配置项
 * @export
 * @interface SaveColumns
 */
export interface UpdateColumns {
  id: number
  fieldName: string
  fieldLabel: string
  ord: number
  width: number
  enable: number
  required: number
}
