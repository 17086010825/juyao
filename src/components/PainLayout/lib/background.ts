/*
 * @Author: bowen
 * @Date: 2022-11-25 15:40:07
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-25 15:41:54
 * @Description: file content
 */

import * as PIXI from 'pixi.js'
const drawLine = () => {
  for (let index = 0; index < window.innerWidth; index += 50) {
    const frame = new PIXI.Graphics()
    frame.beginFill(0xeef0f1)
    frame.lineStyle({ color: 0xfbfbfb, width: 1, alignment: 0 })

    frame.lineTo(0, window.innerHeight * 2)
    frame.position.set(index, 0)
    container.addChild(frame)
  }

  for (let index = 0; index < window.innerHeight; index += 50) {
    const frame = new PIXI.Graphics()
    frame.beginFill(0xeef0f1)
    frame.lineStyle({ color: 0xfbfbfb, width: 1, alignment: 0 })

    frame.lineTo(window.innerWidth * 2, 0)
    frame.position.set(0, index)
    container.addChild(frame)
  }
}
drawLine()
