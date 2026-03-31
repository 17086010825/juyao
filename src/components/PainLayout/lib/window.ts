/*
 * @Author: bowen
 * @Date: 2022-12-08 08:50:07
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-22 08:26:53
 * @Description: file content
 */
import * as PIXI from 'pixi.js'
import config from '../config/index.config'
import { calculateMoveXDistance, calculateMoveYDistance } from '../utils/calculateWindowMoveArea'

const createWindowInstance = (
  windowGraphics: PIXI.Graphics,
  clientCursor: { x: number; y: number },
  wallInstance: PIXI.Graphics
) => {
  // 可移动区域
  const moveArea = {
    x: clientCursor.x,
    y: clientCursor.y,
  }

  //   const windowGraphics = new PIXI.Graphics()
  //     .beginFill(0xffffff, 1)
  //     .lineStyle(1, 0x000000, 0.5);

  windowGraphics.cursor = 'pointer'
  windowGraphics.interactive = true

  const bounds = wallInstance.getBounds()
  // 计算窗户能生成的区域
  if (Math.abs(wallInstance.angle) !== 90) {
    if (wallInstance.angle === 180) {
      moveArea.y = wallInstance.y
    } else if (wallInstance.angle === 0) {
      moveArea.y = wallInstance.y - config.wall.thickness
    }
    // 限制x轴移动在墙范围内
    moveArea.x = calculateMoveXDistance(clientCursor.x, bounds, config.window.width)
    // 绘制窗户
    windowGraphics
      // 绘制窗框
      .drawRect(moveArea.x, moveArea.y, config.window.width, config.wall.thickness)
      // 绘制中间的横线
      .moveTo(moveArea.x, moveArea.y + config.wall.thickness / 2)
      .lineTo(moveArea.x + config.window.width, moveArea.y + config.wall.thickness / 2)
      .endFill()
  } else if (Math.abs(wallInstance.angle) === 90) {
    if (wallInstance.angle === 90) {
      moveArea.x = wallInstance.x
    } else if (wallInstance.angle === -90) {
      moveArea.x = wallInstance.x - config.wall.thickness
    }
    // 限制x轴移动在墙范围内
    moveArea.y = calculateMoveYDistance(clientCursor.y, bounds, config.window.width)
    windowGraphics
      .drawRect(moveArea.x - config.wall.thickness, moveArea.y, config.wall.thickness, config.window.width)
      .moveTo(moveArea.x - config.wall.thickness / 2, moveArea.y)
      .lineTo(moveArea.x - config.wall.thickness / 2, moveArea.y + config.window.width)
      .endFill()
  }

  wallInstance.pivot.set(moveArea.x, moveArea.y)
  wallInstance.position.set(moveArea.x + config.wall.thickness, moveArea.y)

  return wallInstance
}

/**
 * @description: 渲染选中区域
 * @return {*}
 */
const createSelectedWindowArea = (instance: PIXI.Graphics, client: { x: any; y: number }) => {
  const bounds = instance.getBounds()

  const startX = instance.height > instance.width ? bounds.x + bounds.width / 2 : bounds.x
  const startY = instance.height > instance.width ? bounds.y : bounds.y + bounds.height / 2
  const endX = instance.height > instance.width ? bounds.x + bounds.width / 2 : bounds.right
  const endY = instance.height > instance.width ? bounds.bottom : bounds.y + bounds.height / 2

  const selectedArea = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(bounds.x, bounds.y, bounds.width, bounds.height)
    .moveTo(startX, startY)
    .lineTo(endX, endY)
    .endFill()

  return selectedArea
}

export { createWindowInstance, createSelectedWindowArea }
