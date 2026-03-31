/*
 * @Author: bowen
 * @Date: 2022-11-30 09:59:03
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-30 10:00:41
 * @Description: file content
 */

/**
 * @description: 计算鼠标2点之间的距离
 * @return {*}
 */
export const calculateMouse2pointDistance = (current: { x: number; y: number }, base: { x: number; y: number }) => {
  const dx = Math.abs(current.x - base.x)
  const dy = Math.abs(current.y - base.y)
  return Math.sqrt(dx ** 2 + dy ** 2)
}
