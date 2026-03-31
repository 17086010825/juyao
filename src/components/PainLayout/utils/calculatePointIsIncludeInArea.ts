/*
 * @Author: bowen
 * @Date: 2022-12-02 09:08:54
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-02 13:41:08
 * @Description: file content
 */

/**
 * @description:
 * @param {*} client 鼠标点击的点
 * @param {*} bounds 图形边界
 * @return {*}
 */
export const calculatePointIsIncludeInArea = (
  client: { x: number; y: number },
  bounds: { left: number; right: number; top: number; bottom: number }
) => {
  if (bounds.left < client.x && client.x < bounds.right && bounds.top < client.y && client.y < bounds.bottom) {
    return true
  }
  return false
}
