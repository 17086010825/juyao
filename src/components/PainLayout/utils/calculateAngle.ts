/*
 * @Author: bowen
 * @Date: 2022-11-25 16:46:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-30 10:04:56
 * @Description: file content
 */

interface Point {
  x: number
  y: number
}

/**
 * @description: 计算两点之间的角度
 * @param {Point} current 当前鼠标所在位置
 * @param {Point} base 中心点所在位置
 * @return {*}
 */
const calculateAngle = (current: Point, base: Point) => {
  const radian = Math.atan2(current.y - base.y, current.x - base.x) // 返回来的是弧度

  const angle = (180 / Math.PI) * radian // 根据弧度计算角度
  return angle
}

/**
 * @description: 整数返回angle
 * @param {number} angle
 * @return {*}
 */
const integerAngle = (angle: number): number => {
  let _angle = angle
  if (angle >= -45 && angle < 45) {
    _angle = 0
  } else if (angle >= 45 && angle < 135) {
    _angle = 90
  } else if (angle >= 135 || angle < -135) {
    _angle = 180
  } else if (angle >= -135 && angle < -45) {
    _angle = -90
  }
  return _angle
}

export { calculateAngle, integerAngle }
