/*
 * @Description:
 * @version: 1.0
 * @Author: wudongyu
 * @Date: 2022-07-13 14:20:22
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-07-13 14:20:27
 * @Version: 1.0
 */
declare interface IResponse<T = any> {
  regions: any[]
  data: T
  message: string
  code: number
  total?: number
}
