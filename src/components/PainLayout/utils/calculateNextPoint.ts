/*
 * @Author: bowen
 * @Date: 2022-11-30 10:08:07
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-30 14:04:35
 * @Description: file content
 */

/**
 * @description: 计算下次绘制起始点
 * @param {*} bounds 边界
 * @param {*} angle 角度
 * @return {*}
 */
export const calculateNextPoint = (
  bounds: { right: number; top: number; bottom: number; left: number },
  angle: number
) => {
  const point = {
    x: 0,
    y: 0,
  }
  if (angle === 0) {
    point.x = bounds.right
    point.y = bounds.bottom
  } else if (angle === 90) {
    point.x = bounds.left
    point.y = bounds.bottom
  } else if (angle === 180) {
    point.x = bounds.left
    point.y = bounds.top
  } else {
    point.x = bounds.right
    point.y = bounds.top
  }
  return point
}
