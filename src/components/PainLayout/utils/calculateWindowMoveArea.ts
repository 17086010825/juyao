/*
 * @Author: bowen
 * @Date: 2022-12-06 15:50:36
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-04 10:33:46
 * @Description: file content
 */
import config from '../config/index.config'
import type * as PIXI from 'pixi.js'

/**
 * @description: 计算x轴能移动的距离
 * @params moveX 鼠标移动的y
 * @params wallBounds 墙体的bounds
 * @params width 物体本身的宽度
 * @params instance 物体本身的实例
 * @return {*}
 */
const calculateMoveXDistance = (moveX: number, wallBounds: PIXI.Rectangle, width: number, instance?: PIXI.Graphics) => {
  let x = moveX
  let w = width
  if (instance) {
    // if (wallBounds.width < wallBounds.height) {
    //   return instance.x;
    // }
    w = instance.width
  }

  if (moveX < wallBounds.left + config.wall.thickness) {
    //  鼠标移动距离不能小于left
    x = wallBounds.left + config.wall.thickness
  } else if (moveX > wallBounds.left && moveX < wallBounds.right - w - config.wall.thickness) {
    //  鼠标移动距离必须大于left 小于right减去自身的宽度
    x = moveX
  } else if (moveX > wallBounds.right - w - config.wall.thickness) {
    //  鼠标移动距离不能小于right减自身的宽度
    x = wallBounds.right - w - config.wall.thickness
  }
  return x
}

/**
 * @description: 计算y轴能移动的距离
 * @params moveY 鼠标移动的y
 * @params wallBounds 墙体的bounds
 * @params height 物体本身的高度
 * @return {*}
 */
const calculateMoveYDistance = (
  moveY: number,
  wallBounds: PIXI.Rectangle,
  height: number,
  instance?: PIXI.Graphics
) => {
  let y = moveY
  let h = height
  if (instance) {
    // if (wallBounds.width > wallBounds.height) {
    //   return instance.y;
    // }
    h = instance.height
  }

  if (moveY < wallBounds.top + config.wall.thickness) {
    //  鼠标移动距离不能小于top
    y = wallBounds.top + config.wall.thickness
  } else if (moveY > wallBounds.top && moveY < wallBounds.bottom - h - config.wall.thickness) {
    //  鼠标移动距离必须大于top 小于bottom减去自身的高度
    y = moveY
  } else if (moveY > wallBounds.bottom - h - config.wall.thickness) {
    //  鼠标移动距离不能小于bottom减自身的高度
    y = wallBounds.bottom - h - config.wall.thickness
  }
  return y
}

export { calculateMoveXDistance, calculateMoveYDistance }
