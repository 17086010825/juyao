/*
 * @Author: bowen
 * @Date: 2022-11-16 09:00:16
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-16 09:01:47
 * @Description: file content
 */

import type { Location } from '@/components/BaiduMap/map'

/**
 * @description: 创建点坐标
 * @param {*} BMap
 * @param {*} options
 * @return {*}
 */
export function createPoint(BMap, options: Location) {
  const { lng, lat } = options
  return new BMap.Point(lng, lat)
}
