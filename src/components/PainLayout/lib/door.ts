/*
 * @Author: bowen
 * @Date: 2022-12-07 08:36:42
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-07 15:05:24
 * @Description: file content
 */
import * as PIXI from 'pixi.js'
import config from '../config/index.config'

const createDoor = () => {}

/**
 * @description: 渲染选中区域
 * @return {*}
 */
const createSelectedDoorArea = (instance: PIXI.Graphics, client: { x: any; y: number }) => {
  const selectedArea = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(
      client.x + config.door.width - config.wall.thickness / 2,
      client.y + config.wall.thickness / 2,
      config.wall.thickness / 2,
      config.door.width - config.wall.thickness / 2
    )
    .endFill()

  if (instance.angle === 90) {
    selectedArea.position.set(client.x + config.door.width, client.y)
  } else if (instance.angle === -90) {
    selectedArea.position.set(client.x, client.y + config.door.width)
  } else if (instance.angle === 180) {
    selectedArea.position.set(client.x + config.door.width, client.y + config.door.width)
  } else {
    selectedArea.position.set(client.x, client.y)
  }

  selectedArea.pivot.set(client.x, client.y)
  selectedArea.angle = instance.angle

  return selectedArea
}

/**
 * @description: 翻转
 * @param {PIXI} instance
 * @return {*}
 */
const flipDoor = (instance: PIXI.Graphics) => {
  // 翻转
  if (instance.angle === 90) {
    instance.angle = -90
    instance.position.set(instance.x - config.wall.thickness, instance.y + config.door.width)
  } else if (instance.angle === -90) {
    instance.angle = 90
    instance.position.set(instance.x + config.wall.thickness, instance.y - config.door.width)
  } else if (instance.angle === 0) {
    instance.angle = 180
    instance.position.set(instance.x + config.door.width, instance.y + config.wall.thickness)
  } else {
    instance.angle = 0
    instance.position.set(instance.x - config.door.width, instance.y - config.wall.thickness)
  }
}

export { createSelectedDoorArea, flipDoor }
