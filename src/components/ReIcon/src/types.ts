/*
 * @Author: zengxianghui
 * @Date: 2022-09-02 16:07:45
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-09-02 17:10:51
 * @Description:
 * @Version: 1.0
 */
export interface iconType {
  // iconify (https://docs.iconify.design/icon-components/vue/#properties)
  inline?: boolean
  width?: string | number
  height?: string | number
  horizontalFlip?: boolean
  verticalFlip?: boolean
  flip?: string
  rotate?: number | string
  color?: string
  horizontalAlign?: boolean
  verticalAlign?: boolean
  align?: string
  onLoad?: Function
  includes?: Function

  //  all icon
  style?: object
}
