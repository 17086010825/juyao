/*
 * @Author: bowen
 * @Date: 2022-11-16 15:52:00
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-16 15:52:01
 * @Description: 省市区
 */
import { http } from '@/utils/http'

export function getRegionList() {
  return http.post('/adminAreas/tree')
}
