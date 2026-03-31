<!--
 * @Author: bowen
 * @Date: 2022-11-24 15:24:16
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-22 11:15:13
 * @Description: file content
-->
<script setup lang="ts">
import { onMounted, reactive, ref, watch } from 'vue'
import * as PIXI from 'pixi.js'
import { calculateAngle, integerAngle } from './utils/calculateAngle'
import { calculateMouse2pointDistance } from './utils/calculateMouse2pointDistance'
import { calculateNextPoint } from './utils/calculateNextPoint'
import { calculatePointIsIncludeInArea } from './utils/calculatePointIsIncludeInArea'
import { calculateMoveXDistance, calculateMoveYDistance } from './utils/calculateWindowMoveArea'

import { createSelectedDoorArea, flipDoor } from './lib/door'
import { createWindowInstance } from './lib/window'

import config from './config/index.config'
import cursorConfig from './config/cursor.config'
import { generateMixed } from './utils/utils'

const emits = defineEmits(['exportSrc'])

// 地板纹理
const floor = PIXI.Texture.from('layoutTextures/floor.png')
// 瓷砖纹理
const whiteFloor = PIXI.Texture.from('layoutTextures/bedroom.png')
// 方向纹理
const fx = PIXI.Texture.from('layoutTextures/fx.svg')
// 床纹理
const bed = PIXI.Texture.from('layoutTextures/bed.gif')
// 电视纹理
const tv = PIXI.Texture.from('layoutTextures/tv.gif')
// 餐桌纹理
const canzhuo = PIXI.Texture.from('layoutTextures/canzhuo.gif')
// 厨房纹理
const chufang = PIXI.Texture.from('layoutTextures/chufang.gif')
// 马桶纹理
const matong = PIXI.Texture.from('layoutTextures/matong.gif')
// 沙发纹理
const shafa = PIXI.Texture.from('layoutTextures/shafa.gif')

const floorTextures = {
  floor,
  whiteFloor,
}

const textures = {
  bed,
  tv,
  canzhuo,
  chufang,
  matong,
  shafa,
}

const canvasOffsetScreenPosition = reactive({
  x: 0,
  y: 0,
})

// const floorSprite = new PIXI.Sprite(floor);
console.log({
  width: config.application.width,
  height: config.application.height,
})
// 创建一个新的 PIXI.Application 实例
const app = new PIXI.Application({
  backgroundColor: 0xffffff || config.application.background,
  width: config.application.width,
  height: config.application.height,
  antialias: true,
  // resolution: window.devicePixelRatio,
})
console.log(app)
const canvasDom = app.view as any as HTMLCanvasElement

// 创建一个容器
const container = new PIXI.Container()
// app.stage.addChild(
//   new PIXI.Graphics()
//     .beginFill(0xffffff, 1)
//     .drawRect(0, 0, config.application.width, config.application.height)
//     .endFill()
// );
// 开启事件交互
container.interactive = true
// 设置可交互区域
container.hitArea = new PIXI.Rectangle(0, 0, config.application.width, config.application.height)
// 为容器添加name属性
container.name = 'background'
container.zIndex = 1
// 子项按照zIndex排序
container.sortableChildren = true

// 墙体容器
const wallContainer = new PIXI.Container()
// 为容器添加name属性
wallContainer.name = 'wallsPane'
wallContainer.interactive = true
wallContainer.sortableChildren = true
wallContainer.zIndex = 3

// 墙体补全容器
const complementaryContainer = new PIXI.Container()
complementaryContainer.name = 'complementaryPane'
complementaryContainer.zIndex = 3

// 矩形房间容器
const roomContainer = new PIXI.Container()
// 为容器添加name属性
roomContainer.name = 'roomsPane'
roomContainer.interactive = true
roomContainer.sortableChildren = true
roomContainer.zIndex = 3

// 窗户容器
const windowsContainer = new PIXI.Container()
// 为容器添加name属性
windowsContainer.name = 'windowsPane'
windowsContainer.interactive = true
windowsContainer.sortableChildren = true
windowsContainer.zIndex = 4

// 门容器
const doorsContainer = new PIXI.Container()
// 为容器添加name属性
doorsContainer.name = 'doorsPane'
doorsContainer.interactive = true
doorsContainer.sortableChildren = true
doorsContainer.zIndex = 4

// 鼠标悬浮在图形上的样式
const hoverContainer = new PIXI.Container()
// 为容器添加name属性
hoverContainer.name = 'hoverPane'
hoverContainer.interactive = true
hoverContainer.zIndex = 5

// 图形选中时附带的样式
const selectedContainer = new PIXI.Container()
// 为容器添加name属性
selectedContainer.name = 'selectedPane'
selectedContainer.interactive = true
selectedContainer.zIndex = 6

// 标注容器
const markingContainer = new PIXI.Container()
// 为容器添加name属性
markingContainer.name = 'markingPane'
markingContainer.interactive = true
markingContainer.sortableChildren = true
markingContainer.zIndex = 7

// 标注容器
const layoutContainer = new PIXI.Container()
// 为容器添加name属性
layoutContainer.name = 'layoutPane'
layoutContainer.zIndex = 2

// 原点
const originPoint = reactive({
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  angle: 0,
  direction: '',
  left: 0,
  right: 0,
  top: 0,
  bottom: 0,
})

// 差值
const diffPoint = reactive({
  x: 0,
  y: 0,
})
// 鼠标点击的点
const lastClickPoint = reactive({
  x: 0,
  y: 0,
})

// 是否开启绘画
const isDraw = ref(false)
// 绘画模式
const drawMode = ref('')
// 是否绘画中
const isDrawing = ref(false)

// 是否鼠标hover
const isHover = ref(false)

// 是否移动
const isMove = ref(true)
// 移动模式 是x轴移动还是y轴移动 还是xy都可以
const moveMode = ref('all')
const moveInstance = ref('')

// 图形选中高亮实例
const selectedInstance = ref()

// 保存墙体实例路径的列表
const wallInstancePath = reactive<any>([])
// 墙体实例
const wallInstance = ref<PIXI.Graphics>()

// 当前绘制中的墙体实例
const currentWallInstance = ref<PIXI.Graphics | null>(null)

// 窗户实例
const windowSelectedInstance = ref()

// 门实例
const doorInstance = ref()

// 矩形房间实例
const roomInstance = ref()

// 纹理类型
const textureType = ref<TextureType>()

// 标注文字
const marking = ref('')

// 拖动类型
const dragType = ref<'room' | null>(null)
// 移动或拖动的状态 edit:改变大小 dragging:拖动改变位置
const dragStatus = ref<'edit' | 'dragging' | null>(null)
// 拖动方向
const dragDirection = ref<'top' | 'right' | 'bottom' | 'left' | null>(null)

// room 改变大小后的各个方向值
const afterChangedBounds = reactive<any>({})

const idPool = reactive<string[]>([])

// 判断鼠标所在的位置属于哪个矩形房间
const currentRoom = ref<PIXI.DisplayObject | null>(null)

window.addEventListener('keydown', (event: KeyboardEvent) => {
  switch (event.key) {
    case 'Escape':
      // esc 退出  取消当前未绘制完的墙

      // 清除
      console.log('isDraw:', isDraw.value, 'isDrawing:', isDrawing.value)
      // 绘制状态中 取消当前绘制
      if (isDrawing.value) {
        doorInstance.value?.clear()
        roomInstance.value?.clear()
        selectedInstance.value?.destroy()
      }

      // 清空未绘完的墙
      currentWallInstance.value?.clear()
      // 将当前墙体实例重置
      currentWallInstance.value = null
      selectedInstance.value?.removeChildren()

      selectedContainer.removeChildren()
      selectedInstance.value = null

      // 关闭绘制
      isDrawing.value = false
      isDraw.value = false
      // 鼠标上次点击的位置重置
      lastClickPoint.x = 0
      lastClickPoint.y = 0
      break
    case 'ArrowUp':
      if (currentWallInstance.value) {
        currentWallInstance.value.angle = currentWallInstance.value.angle + 1
      }
      break
    case 'ArrowDown':
      if (currentWallInstance.value) {
        currentWallInstance.value.angle = currentWallInstance.value.angle - 1
      }
      break
    case 'Enter':
      // 关闭绘制 但是当前未绘制完墙也会保存
      isDrawing.value = false
      // 调用补全方法 看看是否需要补全
      complementaryPath()

      break

    case 'Delete':
      if (selectedInstance.value) {
        // 删除选中的
        selectedInstance.value.destroy()
        selectedContainer.removeChildren()
      }

      break
    case 'Backspace':
      if (selectedInstance.value) {
        // 删除选中的
        selectedInstance.value.destroy()
        selectedContainer.removeChildren()
      }
      break
    default:
      break
  }
})

/**
 * @description: 补全因为角度导致有空白地方的路径
 * @return {*}
 */
const complementaryPath = () => {
  // 补全因旋转导致空缺的小方块位置
  if (wallInstancePath.length && currentWallInstance.value) {
    const prev = wallInstancePath[wallInstancePath.length - 1]
    const current = currentWallInstance.value.getBounds()

    // 取整计算 补全拐角空缺正方形
    if (
      // 判断上个长方形的 右下角 和当前长方形的 左上角 的 point 取整 后 是否相等
      //  ---- □
      //       |
      Math.trunc(prev.bounds.right) === Math.trunc(current.left) &&
      Math.trunc(prev.bounds.bottom) === Math.trunc(current.top)
    ) {
      if (currentWallInstance.value.angle === 90) {
        // 两种方法
        console.log(current)
        // 重新画墙
        // currentWallInstance.value.clear();
        // drawWall(
        //   current.height + config.wall.thickness,
        //   currentWallInstance.value.angle,
        //   current.left + config.wall.thickness,
        //   current.top
        // );
        // 创建的补全正方形
        const rect = new PIXI.Graphics()
          .beginFill(config.wall.backgroundColor)
          .drawRect(current.x, current.y - config.wall.thickness, config.wall.thickness, config.wall.thickness)
        // currentWallInstance.value.addChild(rect);
        complementaryContainer.addChild(rect)
      }
    } else if (
      // 判断上个长方形的 左下角 和当前长方形的 有上角 的 point 取整 后 是否相等
      //       |
      //  ---- □
      Math.abs(Math.trunc(prev.bounds.left) - Math.trunc(current.right)) < 2 &&
      Math.abs(Math.trunc(prev.bounds.bottom) - Math.trunc(current.top)) < 2
    ) {
      if (currentWallInstance.value.angle === 180) {
        const rect = new PIXI.Graphics()
          .beginFill(config.wall.backgroundColor)
          .drawRect(current.right, current.top, config.wall.thickness, config.wall.thickness)
        complementaryContainer.addChild(rect)
      }
    } else if (
      // 判断上个长方形的 左上角 和当前长方形的 右下角 的 point 取整 后 是否相等
      //  |
      //  □ ----
      Math.trunc(prev.bounds.left) === Math.trunc(current.right) &&
      Math.trunc(prev.bounds.top) === Math.trunc(current.bottom)
    ) {
      if (currentWallInstance.value.angle === -90) {
        const rect = new PIXI.Graphics()
          .beginFill(config.wall.backgroundColor)
          .drawRect(current.right - config.wall.thickness, current.bottom, config.wall.thickness, config.wall.thickness)
        complementaryContainer.addChild(rect)
      }
    } else if (
      // 判断上个长方形的 右上角 和当前长方形的 左下角 的 point 取整 后 是否相等
      //  □ ----
      //  |
      Math.trunc(prev.bounds.right) === Math.trunc(current.left) &&
      Math.trunc(prev.bounds.top) === Math.trunc(current.bottom)
    ) {
      if (currentWallInstance.value.angle === 0) {
        // 创建的补全正方形
        const rect = new PIXI.Graphics()
          .beginFill(config.wall.backgroundColor)
          .drawRect(
            current.left - config.wall.thickness,
            current.bottom - config.wall.thickness,
            config.wall.thickness,
            config.wall.thickness
          )
        complementaryContainer.addChild(rect)
      }
    }
  }
}
// window.addEventListener('click', (e) => {
//   console.log(e);
//   container.addChild(
//     new PIXI.Graphics()
//       .beginFill(0x000000, 1)
//       .drawRect(0, 0, 100, 100)
//       .endFill()
//   );
// });
// canvas 上鼠标点击
app.stage.addListener('pointerdown', (event: PIXI.FederatedPointerEvent) => {
  console.log('🚀 ~ file: App.vue ~ line 419 ~ container.addListener ~ event', event)
  if (!isDraw.value) {
    return
  }
  if (drawMode.value === 'room') {
    if (roomInstance.value) {
      isDrawing.value = false
      roomInstance.value = null
      return
    }
    // 赋值原点 x,y 坐标
    lastClickPoint.x = event.client.x - canvasOffsetScreenPosition.x
    lastClickPoint.y = event.client.y - canvasOffsetScreenPosition.y
    drawRoom(event.client.x - canvasOffsetScreenPosition.x, event.client.y - canvasOffsetScreenPosition.y)
    isDrawing.value = true
  }

  if (drawMode.value === 'window') {
    isDrawing.value = false
  }
  if (drawMode.value === 'door') {
    isDrawing.value = false
  }
  if (drawMode.value === 'texture') {
    isDrawing.value = false
  }
  if (drawMode.value === 'marking') {
    createText(event)
    return
  }
  // 墙hover 和 selected
  // if (isHover.value || selectedInstance.value) {
  //   if (selectedInstance.value) {
  //     const rectBounds = selectedInstance.value._boundsRect;

  //     // 判断点击点是否包含在图形里
  //     if (calculatePointIsIncludeInArea(event.client, rectBounds)) {
  //       return;
  //     }
  //     // 不包含 清除高亮
  //     selectedContainer.removeChildren();
  //   }

  //   return;
  // }
  if (drawMode.value === 'wall') {
    // 当前墙体实例是否存在 存在的时候证明 当前的墙绘画完毕
    if (currentWallInstance.value) {
      // 关闭绘制
      isDrawing.value = false
      // 获取当前墙的边界点
      const currentWallInstanceBounds = currentWallInstance.value.getBounds()

      // 设置下次起始点
      const angle = currentWallInstance.value.angle
      lastClickPoint.x = calculateNextPoint(currentWallInstanceBounds, angle).x
      lastClickPoint.y = calculateNextPoint(currentWallInstanceBounds, angle).y

      // 补全
      complementaryPath()

      // 将绘制完成的墙添加到保存路径里
      wallInstancePath.push({
        instance: currentWallInstance.value,
        bounds: currentWallInstanceBounds,
      })

      // 将当前墙体实例重置
      currentWallInstance.value = null

      // return;
    } else {
      // 第一次绘制
      // 赋值原点 x,y 坐标
      lastClickPoint.x = event.client.x - canvasOffsetScreenPosition.x
      lastClickPoint.y = event.client.y - canvasOffsetScreenPosition.y
    }
    // 开启绘制
    isDrawing.value = true
    drawWall()
  }
})

container.addListener('pointermove', (event: PIXI.FederatedPointerEvent) => {
  if (drawMode.value === 'window' && isDrawing.value) {
    // console.log('w')
    // if (wallInstance.value || selectedInstance.value) {
    //   console.log(123)
    // }

    windowSelectedInstance.value?.clear()
    createWindowOrDoor(event.x - canvasOffsetScreenPosition.x, event.y - canvasOffsetScreenPosition.y, 'window')
  }
  if (drawMode.value === 'door' && isDrawing.value) {
    doorInstance.value?.clear()
    createWindowOrDoor(event.x - canvasOffsetScreenPosition.x, event.y - canvasOffsetScreenPosition.y, 'door')
  }

  if (drawMode.value === 'room' && isDrawing.value) {
    drawRoom(event.x - canvasOffsetScreenPosition.x, event.y - canvasOffsetScreenPosition.y)
  }

  if (drawMode.value === 'texture' && isDrawing.value) {
    createWindowOrDoor(event.x - canvasOffsetScreenPosition.x, event.y - canvasOffsetScreenPosition.y, 'texture')
  }

  if (drawMode.value === 'wall' && currentWallInstance.value && isDrawing.value) {
    // 附近算法
    // const near = (
    //   current: { x: number; y: number },
    //   base: { x: number; y: number }
    // ) => {
    //   return Math.sqrt(
    //     Math.pow(Math.trunc(current.x) - Math.trunc(base.x), 2) +
    //       Math.pow(Math.trunc(current.y) - Math.trunc(base.y), 2)
    //   );
    // };

    // 设置当前墙体实例的角度
    const angle = integerAngle(
      calculateAngle(
        {
          x: event.client.x - canvasOffsetScreenPosition.x,
          y: event.client.y - canvasOffsetScreenPosition.y,
        },
        { x: lastClickPoint.x, y: lastClickPoint.y }
      )
    )
    // 计算鼠标远点和当前点的直线距离
    let wallDistance = calculateMouse2pointDistance(
      {
        x: event.client.x - canvasOffsetScreenPosition.x,
        y: event.client.y - canvasOffsetScreenPosition.y,
      },
      { x: lastClickPoint.x, y: lastClickPoint.y }
    )
    console.log(`${Math.round(wallDistance)}px`)
    // 遍历墙路径 做吸附
    wallInstancePath.forEach(
      (item: {
        instance: PIXI.Graphics
        bounds: {
          right: number
          bottom: number
          height: number
          x: number
          y: number
          width: number
        }
      }) => {
        if (!currentWallInstance.value) {
          return
        }
        // 遍历已有的墙路径 判断当前鼠标所在位置和哪个x点小于10
        // 先判断当前绘制的路径是属于哪个方向的
        if (Math.abs(currentWallInstance.value.angle) === 90) {
          // 竖着画
          // 找到同样角度的路径
          if (Math.abs(item.instance.angle) === 90) {
            // 往下画
            if (currentWallInstance.value.angle === 90) {
              if (Math.abs(event.client.y - canvasOffsetScreenPosition.y - item.bounds.bottom) < 20) {
                wallDistance = Math.abs(currentWallInstance.value.y - item.bounds.bottom)
              }
            } else {
              // 往上画
              // 鼠标距离小于10
              if (Math.abs(event.client.y - canvasOffsetScreenPosition.y - item.bounds.y) < 20) {
                wallDistance = currentWallInstance.value.y - item.bounds.y
              }
            }
          }
        } else {
          // 横着画
          // 找到同样角度的路径
          if (Math.abs(item.instance.angle) !== 90) {
            if (currentWallInstance.value.angle === 0) {
              // 往右画
              if (Math.abs(event.client.x - canvasOffsetScreenPosition.x - item.bounds.right) < 20) {
                // 赋值当前图形起始x点到目标x点之间的差
                wallDistance = Math.abs(currentWallInstance.value.x - item.bounds.right)
              }
            } else {
              // 往左画
              // 鼠标距离和对比图形x距离小于10时
              if (Math.abs(event.client.x - canvasOffsetScreenPosition.x - item.bounds.x) < 20) {
                // 赋值当前图形起始x点到目标x点之间的差
                wallDistance = currentWallInstance.value.x - item.bounds.x
              }
            }
          }
        }
      }
    )

    // 清除上一次绘制的墙，实现实时更新墙的长度
    currentWallInstance.value.clear()
    // 绘制墙
    drawWall(wallDistance, angle)
  }
})

const drawWall = (distance = 0, angle = 0) => {
  const instance = new PIXI.Graphics()
  instance.interactive = true
  if (isDraw.value) {
    instance.cursor = cursorConfig.drawing
  } else {
    instance.cursor = 'move'
  }

  instance.angle = angle
  // 设置墙的颜色
  instance.beginFill(config.wall.backgroundColor, 1)
  // 画墙 x,y为左上角坐标点 w为长度 10是宽度 如果以左下角为中心店 需要y - 墙的宽度 让图形往上挪
  instance.drawRect(
    lastClickPoint.x,
    lastClickPoint.y - config.wall.thickness,
    Math.round(distance),
    config.wall.thickness
  )
  instance.endFill()

  instance.on('pointerenter', () => {
    // 鼠标附上去获取当前的墙体实例
    wallInstance.value = instance
    // 暂时取消hover
    return
    if (isDraw.value) {
      return
    }
    if (
      selectedInstance.value &&
      Math.round(selectedInstance.value.x) === Math.round(instance.x) &&
      Math.round(selectedInstance.value.y) === Math.round(instance.y)
    ) {
      return
    }
    isHover.value = true
    const bounds = instance.getBounds()
    const hoverBorder = new PIXI.Graphics()
      .beginFill(0x00eeff, 0)
      .lineStyle(1, 0x00eeff, 1)
      .drawRect(bounds.x, bounds.y, Math.round(instance.width), config.wall.thickness)
      .endFill()
    console.log(Math.abs(instance.angle))
    if (Math.abs(instance.angle) === 90) {
      hoverBorder.angle = 90
      // 设置墙的中心点
      hoverBorder.pivot.set(bounds.x, bounds.y + config.wall.thickness)
    } else {
      // 设置墙的中心点
      hoverBorder.pivot.set(bounds.x, bounds.y)
    }
    // 设置墙的位置
    hoverBorder.position.set(bounds.x, bounds.y)
    hoverContainer.addChild(hoverBorder)
  })

  instance.on('pointerleave', () => {
    hoverContainer.removeChildren()
    isHover.value = false
  })

  // instance.on(
  //   'pointerdown',
  //   (event) => {
  //     if (isHover.value && isDraw.value === false) {
  //       // 清空选中容器里原先的图形
  //       selectedContainer.removeChildren();

  //       // 计算点击坐标和原点坐标的差值
  //       diffPoint.x = (instance.x) - event.global.x;
  //       diffPoint.y = (instance.y) - event.global.y;

  //       instance.zIndex = 2;
  //       createSelectedArea(instance, Math.round(instance.width));

  //       // 直接拖动
  //       onDragStart();
  //     }
  //   },
  //   instance
  // );
  // 设置墙的中心点
  instance.pivot.set(lastClickPoint.x, lastClickPoint.y)
  // 设置墙的位置
  instance.position.set(lastClickPoint.x, lastClickPoint.y)

  // 将墙添加到容器里
  wallContainer.addChild(instance)
  // 挂载到全局
  currentWallInstance.value = instance
}

const initAfterChangedBounds = () => ({
  top: 0,
  right: 0,
  bottom: 0,
  left: 0,
  point: {
    x: 0,
    y: 0,
  },
  angle: 0,
})
/**
 * @description: 以矩形绘制房间
 * @param {*} x
 * @param {*} y
 * @param {*} instance
 * @return {*}
 */
const drawRoom = (x?: number, y?: number) => {
  // 清除上次图形 并删除清除的id
  if (roomInstance.value) {
    console.log('🚀 ~ file: App.vue ~ line 762 ~ drawRoom ~ roomInstance.value', roomInstance.value)
    try {
      roomInstance.value?.clear()
    } catch (error) {
      throw new Error(`clear room出错:${error}`)
    }
    idPool.splice(idPool.indexOf(roomInstance.value?.name), 1)
    try {
      // 销毁上次图形
      roomInstance.value?.destroy()
    } catch (error) {
      throw new Error(`销毁room出错:${error}`)
    }
  }

  const rect = new PIXI.Graphics()
    .beginFill(0xF0EDE7, 0.1)
    .lineStyle(config.wall.thickness, config.wall.backgroundColor, 1)

  rect.interactive = true
  // 创建唯一id
  const createId = () => {
    const id = generateMixed(12)
    if (idPool.includes(id)) {
      createId()
    }
    return id
  }

  const id: string = createId()
  rect.name = id
  idPool.push(id)
  // if (isDrawing.value) {
  //   rect.cursor = cursorConfig.drawing;
  // } else {
  //   rect.cursor = 'move';
  // }

  if (x && y) {
    // 定位原点
    rect.pivot.set(lastClickPoint.x, lastClickPoint.y)
    rect.position.set(lastClickPoint.x, lastClickPoint.y)
    // 左上
    if (lastClickPoint.x - x > 0 && lastClickPoint.y - y > 0) {
      rect.angle = 180
      rect.drawRect(
        lastClickPoint.x,
        lastClickPoint.y,
        x ? Math.abs(lastClickPoint.x - x) : 0,
        y ? Math.abs(lastClickPoint.y - y) : 0
      )
    } else if (lastClickPoint.x - x < 0 && lastClickPoint.y - y < 0) {
      // 右下
      rect.drawRect(
        lastClickPoint.x,
        lastClickPoint.y,
        x ? Math.abs(lastClickPoint.x - x) : 0,
        y ? Math.abs(lastClickPoint.y - y) : 0
      )
      rect.angle = 0
    } else if (lastClickPoint.x - x < 0 && lastClickPoint.y - y > 0) {
      // 右上
      rect.angle = -90
      rect.drawRect(
        lastClickPoint.x,
        lastClickPoint.y,
        y ? Math.abs(lastClickPoint.y - y) : 0,
        x ? Math.abs(lastClickPoint.x - x) : 0
      )
    } else {
      // 左下
      rect.angle = 90
      rect.drawRect(
        lastClickPoint.x,
        lastClickPoint.y,
        y ? Math.abs(lastClickPoint.y - y) : 0,
        x ? Math.abs(lastClickPoint.x - x) : 0
      )
    }

    roomInstance.value = rect
  } else {
    selectedInstance.value?.clear()
    const bounds = afterChangedBounds[selectedInstance.value.name]
    // 重新绘制
    rect.drawRect(
      originPoint.left + bounds.left,
      originPoint.top + bounds.top,
      originPoint.width + bounds.right - bounds.left,
      originPoint.height - bounds.top + bounds.bottom
    )
    rect.name = selectedInstance.value.name
    createInnerRoomSelectedArea(rect)
  }

  const selected = () => {
    if (!isDraw.value) {
      selectedInstance.value = rect
      const rectBounds = rect.getBounds()
      // 保存选中图形时的边界坐标
      originPoint.left = rectBounds.left + config.point.width
      originPoint.top = rectBounds.top + config.point.width
      originPoint.right = rectBounds.right - config.wall.thickness
      originPoint.bottom = rectBounds.bottom - config.wall.thickness
      originPoint.width = rectBounds.width - config.wall.thickness
      originPoint.height = rectBounds.height - config.wall.thickness
      // 初始化变更后的坐标数据
      afterChangedBounds[rect.name] = initAfterChangedBounds()
      // 创建选择区域
      createInnerRoomSelectedArea(rect)
    }
  }

  rect.on('click', selected)

  roomContainer.addChild(rect)
}

/**
 * @description: 创建房间矩形内的选择区域
 * @return {*}
 */
const createInnerRoomSelectedArea = (instance: PIXI.Graphics) => {
  const bounds = instance.getBounds()

  selectedContainer.removeChildren()

  const selectedArea = new PIXI.Graphics()
    .beginFill(0x1a7af8, 0.3)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(
      bounds.x + config.wall.thickness,
      bounds.y + config.wall.thickness,
      bounds.width - config.wall.thickness * 2,
      bounds.height - config.wall.thickness * 2
    )
    .endFill()

  const selectedAreaBounds = selectedArea.getBounds()

  // 添加上角点
  const topPoint = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.y, config.point.width)
  topPoint.interactive = true
  topPoint.cursor = 'move'
  topPoint.on('pointerenter', () => {
    topPoint
      .clear()
      .beginFill(0x1a7af8, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.y, config.point.width)
  })
  topPoint.on('pointerleave', () => {
    topPoint
      .clear()
      .beginFill(0xffffff, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.y, config.point.width)
  })

  topPoint.on('pointerdown', () => {
    dragType.value = 'room'
    dragStatus.value = 'edit'
    dragDirection.value = 'top'

    onDragStart()
  })
  topPoint.on('pointerup', () => {
    dragType.value = null
    dragStatus.value = null
    dragDirection.value = null
  })

  // 添加下角点
  const bottomPoint = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.bottom, config.point.width)
  bottomPoint.interactive = true
  bottomPoint.cursor = 'move'
  bottomPoint.on('pointerenter', () => {
    bottomPoint
      .clear()
      .beginFill(0x1a7af8, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.bottom, config.point.width)
  })
  bottomPoint.on('pointerleave', () => {
    bottomPoint
      .clear()
      .beginFill(0xffffff, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x + selectedAreaBounds.width / 2, selectedAreaBounds.bottom, config.point.width)
  })

  bottomPoint.on('pointerdown', () => {
    dragType.value = 'room'
    dragStatus.value = 'edit'
    dragDirection.value = 'bottom'

    onDragStart()
  })
  bottomPoint.on('pointerup', () => {
    dragType.value = null
    dragStatus.value = null
    dragDirection.value = null
  })

  // 添加左角点
  const leftPoint = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawCircle(selectedAreaBounds.x, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  leftPoint.interactive = true
  leftPoint.cursor = 'move'
  leftPoint.on('pointerenter', () => {
    leftPoint
      .clear()
      .beginFill(0x1a7af8, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  })
  leftPoint.on('pointerleave', () => {
    leftPoint
      .clear()
      .beginFill(0xffffff, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.x, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  })

  leftPoint.on('pointerdown', () => {
    dragType.value = 'room'
    dragStatus.value = 'edit'
    dragDirection.value = 'left'

    onDragStart()
  })
  leftPoint.on('pointerup', () => {
    dragType.value = null
    dragStatus.value = null
    dragDirection.value = null
  })

  // 添加右角点
  const rightPoint = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawCircle(selectedAreaBounds.right, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  rightPoint.interactive = true
  rightPoint.cursor = 'move'
  rightPoint.on('pointerenter', () => {
    rightPoint
      .clear()
      .beginFill(0x1a7af8, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.right, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  })
  rightPoint.on('pointerleave', () => {
    rightPoint
      .clear()
      .beginFill(0xffffff, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(selectedAreaBounds.right, selectedAreaBounds.top + selectedAreaBounds.height / 2, config.point.width)
  })

  rightPoint.on('pointerdown', () => {
    dragType.value = 'room'
    dragStatus.value = 'edit'
    dragDirection.value = 'right'

    onDragStart()
  })
  rightPoint.on('pointerup', () => {
    dragType.value = null
    dragStatus.value = null
    dragDirection.value = null
  })

  selectedArea.addChild(topPoint)
  selectedArea.addChild(bottomPoint)
  selectedArea.addChild(leftPoint)
  selectedArea.addChild(rightPoint)

  // 添加新的图形
  selectedContainer.addChild(selectedArea)
  selectedInstance.value = instance
}

/**
 * @description: 矩形房间选中添加背景
 * @param {*} texture
 * @return {*}
 */
const rectAddBackground = (texture: 'floor' | 'whiteFloor') => {
  const rect = selectedInstance.value
  const bounds = rect.getBounds()
  const innerRect = new PIXI.Graphics()
    .beginFill(0x1a7af8, 0.3)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(bounds.x + 10, bounds.y + 10, bounds.width - 20, bounds.height - 20)
    .endFill()
  const floorBackground = new PIXI.Graphics()
  for (let y = 0; y < bounds.height / 100; y++) {
    const floorSprite = new PIXI.Sprite(floorTextures[texture])
    floorSprite.width = 100
    floorSprite.height = 100
    floorSprite.y = y * 100
    floorBackground.addChild(floorSprite)
    for (let x = 0; x < bounds.width / 100; x++) {
      const floorSprite = new PIXI.Sprite(floorTextures[texture])
      floorSprite.width = 100
      floorSprite.height = 100
      floorSprite.y = y * 100
      floorSprite.x = x * 100
      floorBackground.addChild(floorSprite)
    }
  }
  floorBackground.x = bounds.x
  floorBackground.y = bounds.y
  floorBackground.mask = innerRect
  const background = new PIXI.Graphics()
    .beginFill(0xFFFFFF, 1)
    .drawRect(0, 0, config.application.width, config.application.height)
    .endFill()

  layoutContainer.addChild(floorBackground)
  container.addChild(background)
}
/**
 * @description: 创建选择区域
 * @param {*} instance
 * @param {*} distance
 * @return {*}
 */
const createSelectedArea = (instance: PIXI.Graphics, distance: number) => {
  selectedContainer.removeChildren()
  const bounds = instance.getBounds()
  const selectedRect = new PIXI.Graphics()
    .beginFill(0x1a7af8, 0.3)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(bounds.x, bounds.y, Math.round(distance), config.wall.thickness)
    .endFill()
  selectedRect.interactive = true
  selectedRect.cursor = 'move'
  if (Math.abs(instance.angle) === 90) {
    selectedRect.angle = 90
    // 设置墙的中心点
    selectedRect.pivot.set(bounds.x, bounds.y + config.wall.thickness)
  } else {
    // 设置墙的中心点
    selectedRect.pivot.set(bounds.x, bounds.y)
  }
  // 设置墙的位置
  selectedRect.position.set(bounds.x, bounds.y)

  // 区域高亮后拖动
  selectedRect.on('pointerdown', () => {
    if (isMove.value) {
      onDragStart()
    }
  })

  // 添加新的图形
  selectedContainer.addChild(selectedRect)
  selectedInstance.value = instance

  // 添加左上角点
  const ltPoint = new PIXI.Graphics().beginFill(0xffffff, 1).lineStyle(1, 0x1a7af8, 1).drawCircle(bounds.x, bounds.y, 5)
  ltPoint.interactive = true
  ltPoint.cursor = 'move'
  ltPoint.on('pointerenter', () => {
    ltPoint.clear().beginFill(0x1a7af8, 1).lineStyle(1, 0x1a7af8, 1).drawCircle(bounds.x, bounds.y, 5)
  })
  ltPoint.on('pointerleave', () => {
    ltPoint.clear().beginFill(0xffffff, 1).lineStyle(1, 0x1a7af8, 1).drawCircle(bounds.x, bounds.y, 5)
  })

  ltPoint.on('pointerdown', () => {
    isMove.value = false
    originPoint.direction = 'left'

    onDragStart()
  })
  ltPoint.on('pointerup', () => {
    isMove.value = true
  })

  // 添加右上角点
  const rtPoint = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawCircle(bounds.x + (Math.abs(instance.angle) === 90 ? bounds.height : bounds.width), bounds.y, 5)
  rtPoint.interactive = true
  rtPoint.cursor = 'move'
  rtPoint.on('pointerenter', () => {
    rtPoint
      .clear()
      .beginFill(0x1a7af8, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(bounds.x + (Math.abs(instance.angle) === 90 ? bounds.height : bounds.width), bounds.y, 5)
  })
  rtPoint.on('pointerleave', () => {
    rtPoint
      .clear()
      .beginFill(0xffffff, 1)
      .lineStyle(1, 0x1a7af8, 1)
      .drawCircle(bounds.x + (Math.abs(instance.angle) === 90 ? bounds.height : bounds.width), bounds.y, 5)
  })
  rtPoint.on('pointerdown', () => {
    isMove.value = false
    originPoint.direction = 'right'
    onDragStart()
  })
  rtPoint.on('pointerup', () => {
    isMove.value = true
  })

  originPoint.x = instance.x
  originPoint.y = instance.y
  originPoint.width = instance.width
  originPoint.angle = instance.angle

  selectedRect.addChild(ltPoint)
  selectedRect.addChild(rtPoint)
}

// ---------------------------------------------------------------------------------------------------------------------

/**
 * @description: 画背景格子
 * @return {*}
 */
const drawBackground = () => {
  const background = new PIXI.Graphics()
  for (let index = 0; index < config.application.width; index += 50) {
    const frame = new PIXI.Graphics()
    frame.beginFill(0xeef0f5, 1)
    frame.lineStyle({ color: 0xfbfbfb, width: 1, alignment: 0 })

    frame.lineTo(0, config.application.height)
    frame.position.set(index, 0)
    background.addChild(frame)
  }

  for (let index = 0; index < config.application.height; index += 50) {
    const frame = new PIXI.Graphics()
    frame.beginFill(0xeef0f1, 1)
    frame.lineStyle({ color: 0xfbfbfb, width: 1, alignment: 0 })

    frame.lineTo(config.application.width, 0)
    frame.position.set(0, index)
    background.addChild(frame)
  }
  app.stage.addChild(background)
}
drawBackground()

/**
 * @description: 拖动开始
 * @return {*}
 */
function onDragStart() {
  // 舞台监听指针移动事件
  app.stage.on('pointermove', onDragMove)
}

/**
 * @description: 监听移动
 * @param {*} event
 * @return {*}
 */
function onDragMove(event: PIXI.FederatedPointerEvent) {
  // 有选中的图形高亮时
  if (selectedInstance.value) {
    // 房间类型
    if (dragType.value === 'room') {
      // 改变大小
      if (dragStatus.value === 'edit') {
        // 上方point
        if (dragDirection.value === 'top') {
          // 鼠标移动距离
          const moveDistance = event.y - canvasOffsetScreenPosition.y - originPoint.top - config.point.width
          afterChangedBounds[selectedInstance.value.name].top = moveDistance
        }
        // 右侧point
        if (dragDirection.value === 'right') {
          // 鼠标移动距离
          const moveDistance = event.x - canvasOffsetScreenPosition.x - originPoint.right
          afterChangedBounds[selectedInstance.value.name].right = moveDistance
        }

        // 下方point
        if (dragDirection.value === 'bottom') {
          // 鼠标移动距离
          const moveDistance = event.y - canvasOffsetScreenPosition.y - originPoint.bottom

          afterChangedBounds[selectedInstance.value.name].bottom = moveDistance
        }

        // 左侧point
        if (dragDirection.value === 'left') {
          // 鼠标移动距离
          const moveDistance = event.x - canvasOffsetScreenPosition.x - originPoint.left - config.point.width
          afterChangedBounds[selectedInstance.value.name].left = moveDistance
        }
        drawRoom()
        return
      }
      return
    }
    console.log(moveMode.value)
    // 以下需要优化
    if (isMove.value) {
      if (moveMode.value === 'x') {
        // 计算鼠标当前位置加上差值 获取X
        const moveX = event.global.x + diffPoint.x
        // 门和窗X轴移动
        if (currentRoom.value) {
          const bounds = currentRoom.value.getBounds()
          selectedInstance.value.x = calculateMoveXDistance(
            moveX,
            bounds,
            selectedInstance.value.width,
            selectedInstance.value
          )
        }
      } else if (moveMode.value === 'y') {
        // 计算鼠标当前位置加上差值 获取Y
        const moveY = event.global.y + diffPoint.y
        // 门和窗Y轴移动
        if (currentRoom.value) {
          const bounds = currentRoom.value.getBounds()
          selectedInstance.value.y = calculateMoveYDistance(
            moveY,
            bounds,
            selectedInstance.value.height,
            selectedInstance.value
          )
        }
      } else {
        console.log(989898989)
        // 墙 or 家具模型
        // 计算鼠标当前位置加上差值
        selectedInstance.value.x = event.global.x + diffPoint.x
        selectedInstance.value.y = event.global.y + diffPoint.y
        // createSelectedArea(
        //   selectedInstance.value,
        //   selectedInstance.value.width
        // );
      }

      // 门
      if (moveInstance.value === 'door') {
        // 清空上次选中区域
        selectedContainer.removeChildren()
        // 重新渲染
        const selectedArea = createSelectedDoorArea(selectedInstance.value, selectedInstance.value.getBounds())
        selectedContainer.addChild(selectedArea)
      } else if (moveInstance.value === 'window') {
        // 清空上次选中区域
        selectedContainer.removeChildren()
        hoverContainer.removeChildren()
        // 重新渲染
        const selectedArea = createWindowSelectedArea(selectedInstance.value, 'select')
        selectedContainer.addChild(selectedArea)
      } else if (moveInstance.value === 'texture') {
        // 清空上次选中区域
        selectedContainer.removeChildren()
        hoverContainer.removeChildren()
      }
    } else {
      // 通过图形旋转角度 判断改变的哪个轴
      if (Math.abs(originPoint.angle) === 90) {
        // 需要移动y轴
        // 移动窗户
        if (drawMode.value === 'window') {
          if (originPoint.direction === 'left') {
            // 改变长度
            selectedInstance.value.height = originPoint.height + originPoint.y - event.global.y
            // 动态改变x坐标点
            selectedInstance.value.y = originPoint.y - (originPoint.y - event.global.y)
          } else {
            // 改变长度
            selectedInstance.value.height = originPoint.height + event.global.y - originPoint.y - originPoint.height
          }
          createWindowSelectedArea(selectedInstance.value, 'select')
        } else if (drawMode.value === 'wall') {
          if (originPoint.direction === 'left') {
            // 改变长度
            selectedInstance.value.width = originPoint.width + originPoint.y - event.global.y
            // 动态改变x坐标点
            selectedInstance.value.y = originPoint.y - (originPoint.y - event.global.y)
          } else {
            // 改变长度
            selectedInstance.value.width = originPoint.width + event.global.y - originPoint.y - originPoint.width
          }
          // 更新选中高亮
          createSelectedArea(selectedInstance.value, selectedInstance.value.width)
        }
      } else {
        if (drawMode.value === 'window') {
          // 移动x轴
          if (originPoint.direction === 'left') {
            // 改变长度
            selectedInstance.value.width = originPoint.width + originPoint.x - event.global.x
            // 动态改变x坐标点
            selectedInstance.value.x = originPoint.x - (originPoint.x - event.global.x)
          } else if (originPoint.direction === 'right') {
            // 改变长度
            selectedInstance.value.width = originPoint.width + event.global.x - originPoint.x - originPoint.width
          }

          // 更新选中高亮 墙
          // createSelectedArea(
          //   selectedInstance.value,
          //   selectedInstance.value.width
          // );
          createWindowSelectedArea(selectedInstance.value, 'select')
        }
      }
    }
  }
}

/**
 * @description: 拖动结束
 * @return {*}
 */
function onDragEnd() {
  // 有选中的图形高亮时
  if (selectedInstance.value) {
    // 取消舞台监听移动事件
    app.stage.off('pointermove', onDragMove)
    isMove.value = true
  }
}

/**
 * @description: 创建标注
 * @param {*} event
 * @return {*}
 */
const createText = (event: PIXI.FederatedPointerEvent) => {
  let isTextMove = false

  const text = new PIXI.Text(marking.value, {
    fontSize: 24,
    fill: 0x000000,
    align: 'center',
  })

  text.interactive = true
  text.cursor = 'pointer'

  text.position.set(event.client.x - canvasOffsetScreenPosition.x, event.client.y - canvasOffsetScreenPosition.y)
  text.anchor.set(0.5)

  // 移动标注
  const moveText = (event: PIXI.FederatedPointerEvent) => {
    if (isTextMove) {
      text.x = event.client.x - canvasOffsetScreenPosition.x
      text.y = event.client.y - canvasOffsetScreenPosition.y
    }
  }

  text.on('pointerdown', () => {
    text.cursor = 'move'
    // 改变颜色
    text.style = {
      fill: '#1a7af8',
    }
    // 开启移动
    isTextMove = true
    // 开始监听app移动
    app.stage.on('pointermove', moveText)
  })

  text.on('pointerup', () => {
    // 改变颜色
    text.style = {
      fill: '#000000',
    }
    // 取消监听
    app.stage.off('pointermove', moveText)
    // 关闭移动
    isTextMove = false
  })

  // 添加到容器
  markingContainer.addChild(text)

  // 结束绘制
  isDraw.value = false
}

/**
 * @description: 创建窗户的高亮区域
 * @return {*}
 */
const createWindowSelectedArea = (instance: PIXI.Graphics, mode: 'hover' | 'select') => {
  const pointWidth = config.point.width

  selectedContainer.removeChildren()
  hoverContainer.removeChildren()

  const bounds = instance.getBounds()

  const startX = instance.height > instance.width ? bounds.x + bounds.width / 2 : bounds.x
  const startY = instance.height > instance.width ? bounds.y : bounds.y + bounds.height / 2
  const endX = instance.height > instance.width ? bounds.x + bounds.width / 2 : bounds.right
  const endY = instance.height > instance.width ? bounds.bottom : bounds.y + bounds.height / 2

  const graphics = new PIXI.Graphics()
    .beginFill(0xffffff, 1)
    .lineStyle(1, 0x1a7af8, 1)
    .drawRect(bounds.x, bounds.y, bounds.width, bounds.height)
    .moveTo(startX, startY)
    .lineTo(endX, endY)
    .endFill()

  graphics.interactive = true

  if (mode === 'hover') {
    graphics.cursor = 'pointer'

    graphics.on('pointerleave', () => {
      hoverContainer.removeChildren()
    })

    graphics.on('pointerdown', () => {
      createWindowSelectedArea(instance, 'select')
    })

    hoverContainer.addChild(graphics)
  } else if (mode === 'select') {
    graphics.cursor = 'move'

    graphics.on('pointerdown', (event) => {
      selectedContainer.removeChildren()

      // 计算点击坐标和原点坐标的差值
      diffPoint.x = instance.x - event.global.x
      diffPoint.y = instance.y - event.global.y

      if (isMove.value) {
        onDragStart()
      }

      if (instance.height > instance.width) {
        moveMode.value = 'y'
      } else {
        moveMode.value = ''
      }

      moveInstance.value = 'window'

      selectedInstance.value = instance
    })

    const ltPointPosition = {
      x: instance.height > instance.width ? bounds.x + instance.width / 2 : bounds.x,
      y: instance.height > instance.width ? bounds.y : bounds.y + instance.height / 2,
    }
    // 添加左上角点
    const ltPoint = new PIXI.Graphics()
      .beginFill(0xFFFFFF, 1)
      .lineStyle(1, 0x1A7AF8, 1)
      .drawCircle(ltPointPosition.x, ltPointPosition.y, pointWidth)
    ltPoint.interactive = true
    ltPoint.cursor = 'move'
    ltPoint.on('pointerenter', () => {
      ltPoint
        .clear()
        .beginFill(0x1A7AF8, 1)
        .lineStyle(1, 0x1A7AF8, 1)
        .drawCircle(ltPointPosition.x, ltPointPosition.y, pointWidth)
    })
    ltPoint.on('pointerleave', () => {
      ltPoint
        .clear()
        .beginFill(0xFFFFFF, 1)
        .lineStyle(1, 0x1A7AF8, 1)
        .drawCircle(ltPointPosition.x, ltPointPosition.y, pointWidth)
    })

    ltPoint.on('pointerdown', () => {
      isMove.value = false
      originPoint.direction = 'left'
      drawMode.value = 'window'
      onDragStart()
    })
    ltPoint.on('pointerup', () => {
      isMove.value = true
    })
    graphics.addChild(ltPoint)

    const rtPointPosition = {
      x: instance.height > instance.width ? bounds.left + instance.width / 2 : bounds.right,
      y: instance.height > instance.width ? bounds.bottom : bounds.top + instance.height / 2,
    }

    // 添加右上角点
    const rtPoint = new PIXI.Graphics()
      .beginFill(0xFFFFFF, 1)
      .lineStyle(1, 0x1A7AF8, 1)
      .drawCircle(rtPointPosition.x, rtPointPosition.y, pointWidth)
    rtPoint.interactive = true
    rtPoint.cursor = 'move'
    rtPoint.on('pointerenter', () => {
      rtPoint
        .clear()
        .beginFill(0x1A7AF8, 1)
        .lineStyle(1, 0x1A7AF8, 1)
        .drawCircle(rtPointPosition.x, rtPointPosition.y, pointWidth)
    })
    rtPoint.on('pointerleave', () => {
      rtPoint
        .clear()
        .beginFill(0xFFFFFF, 1)
        .lineStyle(1, 0x1A7AF8, 1)
        .drawCircle(rtPointPosition.x, rtPointPosition.y, pointWidth)
    })
    rtPoint.on('pointerdown', () => {
      isMove.value = false
      originPoint.direction = 'right'
      drawMode.value = 'window'
      onDragStart()
    })
    rtPoint.on('pointerup', () => {
      isMove.value = true
    })

    graphics.addChild(rtPoint)
    console.log(instance.height)
    originPoint.x = instance.x
    originPoint.y = instance.y
    originPoint.width = instance.width
    originPoint.height = instance.height
    originPoint.angle = instance.height > instance.width ? 90 : 0

    selectedInstance.value = instance

    selectedContainer.addChild(graphics)
  }
  return graphics
}

/**
 * @description: 创建窗户
 * @param {*} clientCursorX 鼠标x
 * @param {*} clientCursorY 鼠标y
 * @return {*}
 */
const createWindowOrDoor = (
  clientCursorX: number,
  clientCursorY: number,
  type: 'window' | 'door' | 'texture' = 'window'
) => {
  if (type === 'texture') {
    if (selectedInstance.value) {
      selectedInstance.value?.destroy()
    }
    const tType = textureType.value
    if (!tType) {
      return
    }
    const textureInstance = new PIXI.Sprite(textures[tType])
    textureInstance.interactive = true
    textureInstance.scale.set(0.2)
    textureInstance.x = clientCursorX
    textureInstance.y = clientCursorY
    textureInstance.anchor.set(0.5)

    textureInstance.on('pointerenter', () => {
      console.log(drawMode.value)
      textureInstance.cursor = 'pointer'
      // textureInstance.angle += 90;
    })
    textureInstance.on('pointerdown', () => {
      selectedInstance.value = textureInstance

      moveInstance.value = 'texture'
      moveMode.value = ''

      onDragStart()
      const textureInstanceBounds = textureInstance.getBounds()
      console.log('🚀 ~ file: App.vue ~ line 1744 ~ textureInstance.on ~ textureInstanceBounds', textureInstanceBounds)
      const selectedArea = new PIXI.Graphics()
        .beginFill(0x1a7af8, 0.3)
        .lineStyle(1, 0x1a7af8, 1)
        .drawRect(
          textureInstanceBounds.x - 10,
          textureInstanceBounds.y - 10,
          textureInstanceBounds.width + 20,
          textureInstanceBounds.height + 20
        )
      selectedArea.interactive = true
      selectedArea.cursor = 'move'

      selectedArea.on('pointerdown', () => {
        onDragStart()
      })

      selectedContainer.addChild(selectedArea)
    })
    selectedInstance.value = textureInstance
    windowsContainer.addChild(textureInstance)
    return
  }

  // 窗户和门的宽度
  const instanceWidth = type === 'door' ? config.door.width : config.window.width
  // 窗户和门的厚度 取墙厚度
  const thickness = config.wall.thickness
  // 移动区域
  const moveArea = { x: clientCursorX, y: clientCursorY }
  // 必须存在room的情况下才可以继续执行
  if (roomContainer.children.length) {
    const rooms = roomContainer.children

    // 创建图形实例
    const graphicsInstance = new PIXI.Graphics().beginFill(0xffffff, 1).lineStyle(1, 0x000000, 0)

    graphicsInstance.cursor = 'pointer'
    graphicsInstance.interactive = true
    // 判断鼠标在哪个room中
    const isInArea = (bounds: PIXI.Rectangle) => {
      if (
        moveArea.x >= bounds.left &&
        moveArea.x <= bounds.right &&
        moveArea.y <= bounds.bottom &&
        moveArea.y >= bounds.top
      ) {
        return true
      }
      return false
    }
    rooms.forEach((item) => {
      const itemBounds = item.getBounds()
      if (isInArea(itemBounds)) {
        if (!currentRoom.value) {
          currentRoom.value = item
        } else if (currentRoom.value.name !== item.name) {
          currentRoom.value = item
        }
      }
    })
    // 鼠标是否在room里 选出当前room
    if (!currentRoom.value) {
      return
    }
    // room边界
    const currentRoomBounds = currentRoom.value.getBounds()
    // room四边墙
    const canMoveTop = [currentRoomBounds.top, currentRoomBounds.top + thickness]
    const canMoveRight = [currentRoomBounds.right - thickness, currentRoomBounds.right]
    const canMoveBottom = [currentRoomBounds.bottom - thickness, currentRoomBounds.bottom]
    const canMoveLeft = [currentRoomBounds.left, currentRoomBounds.left + thickness]

    /**
     * @description: 创建横向窗户
     * @param {*} x
     * @param {*} y
     * @return {*}
     */
    const createHorizontal = (x: number, y: number) => {
      // 存在上一个窗户的时候销毁一下
      if (windowSelectedInstance.value) {
        windowSelectedInstance.value.clear()
        windowSelectedInstance.value.destroy()
      }
      // 绘制横向窗户
      graphicsInstance
        .lineStyle(1, 0x000000, 0.5)
        .drawRect(x, y, instanceWidth, thickness)
        .moveTo(x, y + thickness / 2)
        .lineStyle(1, 0x000000, 0.5)
        .lineTo(x + instanceWidth, y + thickness / 2)
        .endFill()

      // 定位窗户
      graphicsInstance.position.set(x, y)

      graphicsInstance.pivot.set(x, y)
      // 鼠标移入窗户
      graphicsInstance.on('pointerenter', () => {
        if (isDrawing.value) {
          return
        }
        // 编辑状态下执行创建选择窗户区域
        createWindowSelectedArea(graphicsInstance, 'hover')
      })

      windowSelectedInstance.value = graphicsInstance
      windowsContainer.addChild(graphicsInstance)
    }

    /**
     * @description: 创建竖向窗户
     * @param {*} x
     * @param {*} y
     * @return {*}
     */
    const createVertical = (x: number, y: number) => {
      // 销毁上一个窗户
      if (windowSelectedInstance.value) {
        windowSelectedInstance.value.clear()
        windowSelectedInstance.value.destroy()
      }
      // 创建窗户
      graphicsInstance
        .drawRect(x - thickness, y, thickness, instanceWidth)
        .lineStyle(1, 0x000000, 0.5)
        .moveTo(x - thickness / 2, y)
        .lineStyle(1, 0x000000, 0.5)
        .lineTo(x - thickness / 2, y + instanceWidth)
        .endFill()
      // 定位
      graphicsInstance.position.set(x + thickness, y)

      graphicsInstance.pivot.set(x, y)
      // 鼠标移入窗户
      graphicsInstance.on('pointerenter', () => {
        if (isDrawing.value) {
          return
        }
        // 编辑状态下创建窗户
        createWindowSelectedArea(graphicsInstance, 'hover')
      })

      windowSelectedInstance.value = graphicsInstance
      windowsContainer.addChild(graphicsInstance)
    }

    /**
     * @description: 创建门
     * @param {*} x
     * @param {*} y
     * @return {*}
     */
    const createDoor = (x: number, y: number) => {
      // 销毁上一个窗户
      if (doorInstance.value) {
        doorInstance.value.clear()
        doorInstance.value.destroy()
      }
      // 定位门
      graphicsInstance.pivot.set(x, y)
      graphicsInstance.position.set(x, y)
      // 绘制门
      graphicsInstance
        .lineStyle(1, 0x000000, 0.5)
        .drawRect(x, y, instanceWidth, thickness)
        .beginFill(0xffffff, 1)
        .lineStyle(1, 0x000000, 0.5)
        .moveTo(x, y + thickness / 2)
        .lineTo(x + instanceWidth, y + thickness / 2)
        .arc(x + instanceWidth, y, instanceWidth, 2.53 * Math.PI, 0.97 * Math.PI)

        .moveTo(x + instanceWidth / 2, y + thickness)
        .lineTo(x + instanceWidth, y + thickness)
        .lineStyle(1, 0x000000, 0.75)
        .drawRect(x + instanceWidth - thickness / 2, y + thickness / 2, thickness / 2, instanceWidth - thickness / 2)
        .endFill()
      // 门点击
      graphicsInstance.on('pointerdown', (event) => {
        selectedContainer.removeChildren()
        const d = createSelectedDoorArea(graphicsInstance, graphicsInstance.getBounds())
        graphicsInstance.cursor = 'move'
        // 计算点击坐标和原点坐标的差值
        diffPoint.x = graphicsInstance.getBounds().x - event.global.x
        diffPoint.y = graphicsInstance.getBounds().y - event.global.y
        onDragStart()
        isMove.value = true
        if (Math.abs(graphicsInstance.angle) === 90) {
          moveMode.value = 'y'
        } else {
          moveMode.value = 'x'
        }
        console.log(graphicsInstance)
        doorInstance.value = graphicsInstance
        selectedInstance.value = graphicsInstance
        moveInstance.value = 'door'
        selectedContainer.addChild(d)
      })

      doorInstance.value = graphicsInstance
      doorsContainer.addChild(graphicsInstance)
    }
    // 左上角
    // 鼠标附在左半边的左上角小方块创建竖向窗户
    if (
      clientCursorY >= currentRoomBounds.top &&
      clientCursorX >= currentRoomBounds.left &&
      clientCursorX <= currentRoomBounds.left + thickness / 2 &&
      clientCursorY <= currentRoomBounds.top + thickness
    ) {
      moveArea.y = currentRoomBounds.top + thickness
      moveArea.x = currentRoomBounds.left
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
      return
    }
    // 鼠标附在右半边的左上角小方块创建横向窗户
    if (
      clientCursorY >= currentRoomBounds.top &&
      clientCursorX >= currentRoomBounds.left + thickness / 2 &&
      clientCursorX <= currentRoomBounds.left + thickness &&
      clientCursorY <= currentRoomBounds.top + thickness
    ) {
      moveArea.y = currentRoomBounds.top
      moveArea.x = currentRoomBounds.left + thickness
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
      return
    }
    // 右上角
    // 鼠标附在左半边的右上角小方块创建横向窗户
    if (
      clientCursorY >= currentRoomBounds.top &&
      clientCursorX >= currentRoomBounds.right - thickness &&
      clientCursorX <= currentRoomBounds.right - thickness / 2 &&
      clientCursorY <= currentRoomBounds.top + thickness
    ) {
      moveArea.y = currentRoomBounds.top
      moveArea.x = currentRoomBounds.right - thickness - instanceWidth
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
      return
    }
    // 右上角
    // 鼠标附在右半边的右上角小方块创建竖向窗户
    if (
      clientCursorY >= currentRoomBounds.top &&
      clientCursorX >= currentRoomBounds.right - thickness / 2 &&
      clientCursorX <= currentRoomBounds.right &&
      clientCursorY <= currentRoomBounds.top + thickness
    ) {
      moveArea.y = currentRoomBounds.top + thickness
      moveArea.x = currentRoomBounds.right - thickness
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
      return
    }

    // 左下角
    // 鼠标附在左半边的左下角小方块创建竖向窗户
    if (
      clientCursorY >= currentRoomBounds.bottom - thickness &&
      clientCursorX >= currentRoomBounds.left &&
      clientCursorX <= currentRoomBounds.left + thickness / 2 &&
      clientCursorY <= currentRoomBounds.bottom
    ) {
      moveArea.y = currentRoomBounds.bottom - thickness - instanceWidth
      moveArea.x = currentRoomBounds.left
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
      return
    }
    // 鼠标附在右半边的左下角小方块创建横向窗户
    if (
      clientCursorY >= currentRoomBounds.bottom - thickness &&
      clientCursorX >= currentRoomBounds.left + thickness / 2 &&
      clientCursorX <= currentRoomBounds.left + thickness &&
      clientCursorY <= currentRoomBounds.bottom
    ) {
      moveArea.y = currentRoomBounds.bottom - thickness
      moveArea.x = currentRoomBounds.left + thickness
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
      return
    }

    // 右下角
    // 鼠标附在左半边的右下角小方块创建横向窗户
    if (
      clientCursorY >= currentRoomBounds.bottom - thickness &&
      clientCursorX >= currentRoomBounds.right - thickness &&
      clientCursorX <= currentRoomBounds.right - thickness / 2 &&
      clientCursorY <= currentRoomBounds.bottom
    ) {
      moveArea.y = currentRoomBounds.bottom - thickness
      moveArea.x = currentRoomBounds.right - thickness - instanceWidth
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
      return
    }
    // 鼠标附在右半边的右下角小方块创建竖向窗户
    if (
      clientCursorY >= currentRoomBounds.bottom - thickness &&
      clientCursorX >= currentRoomBounds.right - thickness / 2 &&
      clientCursorX <= currentRoomBounds.right &&
      clientCursorY <= currentRoomBounds.bottom
    ) {
      moveArea.y = currentRoomBounds.bottom - thickness - instanceWidth
      moveArea.x = currentRoomBounds.right - thickness
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
      return
    }

    // 鼠标在上边移动
    if (clientCursorY >= canMoveTop[0] && clientCursorY <= canMoveTop[1]) {
      moveArea.y = currentRoomBounds.top

      // 鼠标接近右侧
      if (clientCursorX >= canMoveRight[0] - instanceWidth && clientCursorX <= canMoveRight[1]) {
        moveArea.x = canMoveRight[0] - instanceWidth
      }
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
      return
    }

    // left
    if (clientCursorX >= canMoveLeft[0] && clientCursorX <= canMoveLeft[1]) {
      moveArea.x = currentRoomBounds.left
      if (clientCursorY >= canMoveBottom[0] - instanceWidth && clientCursorY <= canMoveBottom[1]) {
        moveArea.y = canMoveBottom[0] - instanceWidth
      }
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
    }

    // bottom
    if (clientCursorY >= canMoveBottom[0] && clientCursorY <= canMoveBottom[1]) {
      moveArea.y = currentRoomBounds.bottom - thickness

      if (
        (clientCursorX >= canMoveLeft[0] && clientCursorX <= canMoveLeft[1]) ||
        (clientCursorX >= canMoveRight[0] && clientCursorX <= canMoveRight[1])
      ) {
        return
      }
      if (clientCursorX >= canMoveRight[0] - instanceWidth && clientCursorX <= canMoveRight[1]) {
        moveArea.x = canMoveRight[0] - instanceWidth
      }
      if (type === 'door') {
        createDoor(moveArea.x, moveArea.y)
        return
      }
      createHorizontal(moveArea.x, moveArea.y)
    }

    // right
    if (clientCursorX >= canMoveRight[0] && clientCursorX <= canMoveRight[1]) {
      moveArea.x = currentRoomBounds.right - thickness
      if (clientCursorY >= canMoveBottom[0] - instanceWidth && clientCursorY <= canMoveBottom[1]) {
        moveArea.y = canMoveBottom[0] - instanceWidth
      }
      if (type === 'door') {
        createDoor(moveArea.x + thickness, moveArea.y)
        graphicsInstance.angle = 90
        return
      }
      createVertical(moveArea.x, moveArea.y)
    }
  }

  // if (!wallInstance.value) {
  //   return;
  // }
  // const bounds = wallInstance.value.getBounds();
  // const graphicsInstance = new PIXI.Graphics()
  //   .beginFill(0xffffff, 1)
  //   .lineStyle(1, 0x000000, 0);

  // graphicsInstance.cursor = 'pointer';
  // graphicsInstance.interactive = true;

  // // 计算窗户存在的区域
  // if (Math.abs(wallInstance.value.angle) !== 90) {
  //   if (wallInstance.value.angle === 180) {
  //     moveArea.y = wallInstance.value.y;
  //     // 限制x轴移动在墙范围内
  //     if (clientCursorX < bounds.left) {
  //       moveArea.x = bounds.left;
  //     } else if (
  //       clientCursorX > bounds.left &&
  //       clientCursorX < bounds.right - instanceWidth
  //     ) {
  //       moveArea.x = clientCursorX;
  //     } else if (clientCursorX > bounds.right - instanceWidth) {
  //       moveArea.x = bounds.right - instanceWidth;
  //     }
  //   } else if (wallInstance.value.angle === 0) {
  //     moveArea.y = wallInstance.value.y - thickness;
  //     // 限制x轴移动在墙范围内
  //     if (clientCursorX < bounds.left) {
  //       moveArea.x = bounds.left;
  //     } else if (
  //       clientCursorX > bounds.left &&
  //       clientCursorX < bounds.right - instanceWidth
  //     ) {
  //       moveArea.x = clientCursorX;
  //     } else if (clientCursorX > bounds.right - instanceWidth) {
  //       moveArea.x = bounds.right - instanceWidth;
  //     }
  //   }
  //   graphicsInstance
  //     .drawRect(moveArea.x, moveArea.y, instanceWidth, thickness)
  //     .moveTo(moveArea.x, moveArea.y + thickness / 2)
  //     .lineStyle(1, 0x000000, 0.5)
  //     .lineTo(moveArea.x + instanceWidth, moveArea.y + thickness / 2)
  //     .endFill();

  //   graphicsInstance.position.set(moveArea.x, moveArea.y);
  // } else if (Math.abs(wallInstance.value.angle) === 90) {
  //   if (wallInstance.value.angle === 90) {
  //     moveArea.x = wallInstance.value.x;
  //     if (clientCursorY < bounds.top) {
  //       moveArea.y = bounds.top;
  //     } else if (
  //       clientCursorY > bounds.top &&
  //       clientCursorY < bounds.bottom - instanceWidth
  //     ) {
  //       moveArea.y = clientCursorY;
  //     } else if (clientCursorY > bounds.bottom - instanceWidth) {
  //       moveArea.y = bounds.bottom - instanceWidth;
  //     }
  //   } else if (wallInstance.value.angle === -90) {
  //     moveArea.x = wallInstance.value.x - thickness;
  //     if (clientCursorY < bounds.top) {
  //       moveArea.y = bounds.top;
  //     } else if (
  //       clientCursorY > bounds.top &&
  //       clientCursorY < bounds.bottom - instanceWidth
  //     ) {
  //       moveArea.y = clientCursorY;
  //     } else if (clientCursorY > bounds.bottom - instanceWidth) {
  //       moveArea.y = bounds.bottom - instanceWidth;
  //     }
  //   }

  //   graphicsInstance
  //     .drawRect(
  //       moveArea.x - thickness,
  //       moveArea.y,
  //       thickness,
  //       instanceWidth
  //     )
  //     .moveTo(moveArea.x - thickness / 2, moveArea.y)
  //     .lineStyle(1, 0x000000, 0.5)
  //     .lineTo(moveArea.x - thickness / 2, moveArea.y + instanceWidth)
  //     .endFill();
  //   graphicsInstance.position.set(moveArea.x + thickness, moveArea.y);
  // }

  // graphicsInstance.pivot.set(moveArea.x, moveArea.y);

  // windowSelectedInstance.value = graphicsInstance;
  // windowsContainer.addChild(graphicsInstance);
}

// /**
//  * @description: 创建门
//  * @param {*} clientCursorX 鼠标x
//  * @param {*} c_y 鼠标y
//  * @return {*}
//  */
// const createDoor = (clientCursorX: number, clientCursorY: number) => {
//   // const moveArea = { x: clientCursorX, y: clientCursorY };
//   // // 门宽度
//   // const instanceWidth = config.door.width;
//   // // 门厚度 取 墙的厚度
//   // const doorThickness = config.wall.thickness;
//   // // // 绝对值后的角度
//   // // const absAngle = Math.abs(WI.angle);
//   // // // 墙的角度
//   // // const angle = WI.angle;
//   // // 创建门的实例
//   // const door = new PIXI.Graphics()
//   //   .beginFill(0xffffff, 1)
//   //   .lineStyle(1, 0x000000, 0);
//   // // 门可以交互
//   // door.interactive = true;
//   // door.cursor = 'move';
//   // if (!roomContainer.children.length) {
//   //   return;
//   // }
//   // const rooms = roomContainer.children;
//   // const isInArea = (bounds: PIXI.Rectangle) => {
//   //   if (
//   //     moveArea.x >= bounds.left &&
//   //     moveArea.x <= bounds.right &&
//   //     moveArea.y <= bounds.bottom &&
//   //     moveArea.y >= bounds.top
//   //   ) {
//   //     return true;
//   //   }
//   //   return false;
//   // };
//   // rooms.forEach((item) => {
//   //   const itemBounds = item.getBounds();
//   //   if (isInArea(itemBounds)) {
//   //     if (!currentRoom.value) {
//   //       currentRoom.value = item;
//   //     } else if (currentRoom.value.name !== item.name) {
//   //       currentRoom.value = item;
//   //     }
//   //   }
//   // });

//   // if (!currentRoom.value) {
//   //   return;
//   // }

//   // const currentRoomBounds = currentRoom.value.getBounds();
//   // console.log(
//   //   '🚀 ~ file: App.vue ~ line 2152 ~ createDoor ~ currentRoomBounds',
//   //   currentRoomBounds
//   // );
//   // const canMoveRight = [
//   //   currentRoomBounds.right - config.wall.thickness,
//   //   currentRoomBounds.right,
//   // ];
//   // const canMoveBottom = [
//   //   currentRoomBounds.bottom - config.wall.thickness,
//   //   currentRoomBounds.bottom,
//   // ];
//   // const canMoveLeft = [
//   //   currentRoomBounds.left,
//   //   currentRoomBounds.left + config.wall.thickness,
//   // ];

//   // const createDoor = (x, y) => {
//   //   door.pivot.set(x, y);
//   //   door.position.set(x, y);
//   //   door
//   //     .drawRect(x, y, instanceWidth, doorThickness)
//   //     .beginFill(0xffffff, 1)
//   //     .lineStyle(1, 0x000000, 0.5)
//   //     .moveTo(x, y + doorThickness / 2)
//   //     .lineTo(x + instanceWidth, y + doorThickness / 2)
//   //     .arc(x + instanceWidth, y, instanceWidth, 2.53 * Math.PI, 0.97 * Math.PI)

//   //     .moveTo(x + instanceWidth / 2, y + doorThickness)
//   //     .lineTo(x + instanceWidth, y + doorThickness)
//   //     .lineStyle(1, 0x000000, 0.75)
//   //     .drawRect(
//   //       x + instanceWidth - doorThickness / 2,
//   //       y + doorThickness / 2,
//   //       doorThickness / 2,
//   //       instanceWidth - doorThickness / 2
//   //     )
//   //     .endFill();
//   //   door.on('pointerdown', (event) => {
//   //     selectedContainer.removeChildren();
//   //     const d = createSelectedDoorArea(door, door.getBounds());
//   //     // 计算点击坐标和原点坐标的差值
//   //     diffPoint.x = door.getBounds().x - event.global.x;
//   //     diffPoint.y = door.getBounds().y - event.global.y;
//   //     onDragStart();
//   //     isMove.value = true;
//   //     if (Math.abs(door.angle) === 90) {
//   //       moveMode.value = 'y';
//   //     } else {
//   //       moveMode.value = 'x';
//   //     }
//   //     console.log(door);
//   //     doorInstance.value = door;
//   //     selectedInstance.value = door;
//   //     moveInstance.value = 'door';
//   //     selectedContainer.addChild(d);
//   //   });

//   //   doorInstance.value = door;
//   //   doorsContainer.addChild(door);
//   // };

//   // // 鼠标在上边移动
//   // if (
//   //   clientCursorY >= currentRoomBounds.top &&
//   //   clientCursorY <= currentRoomBounds.top + config.wall.thickness
//   // ) {
//   //   moveArea.y = currentRoomBounds.top;
//   //   console.log(
//   //     '🚀 ~ file: App.vue ~ line 2240 ~ createDoor ~ moveArea',
//   //     moveArea
//   //   );

//   //   // 鼠标接近右侧
//   //   if (
//   //     clientCursorX >= canMoveRight[0] - config.door.width &&
//   //     clientCursorX <= canMoveRight[1]
//   //   ) {
//   //     moveArea.x = canMoveRight[0] - config.door.width;
//   //   }
//   //   createDoor(moveArea.x, moveArea.y);
//   //   return;
//   // }

//   // // left
//   // if (clientCursorX >= canMoveLeft[0] && clientCursorX <= canMoveLeft[1]) {
//   //   moveArea.x = currentRoomBounds.left;
//   //   if (
//   //     clientCursorY >= canMoveBottom[0] - instanceWidth &&
//   //     clientCursorY <= canMoveBottom[1]
//   //   ) {
//   //     moveArea.y = canMoveBottom[0] - instanceWidth;
//   //   }

//   //   createVertical(moveArea.x, moveArea.y);
//   // }

//   // // bottom
//   // if (
//   //   clientCursorY >= canMoveBottom[0] &&
//   //   clientCursorY <= canMoveBottom[1]
//   // ) {
//   //   moveArea.y = currentRoomBounds.bottom - config.wall.thickness;

//   //   if (
//   //     (clientCursorX >= canMoveLeft[0] && clientCursorX <= canMoveLeft[1]) ||
//   //     (clientCursorX >= canMoveRight[0] && clientCursorX <= canMoveRight[1])
//   //   ) {
//   //     return;
//   //   }
//   //   if (
//   //     clientCursorX >= canMoveRight[0] - instanceWidth &&
//   //     clientCursorX <= canMoveRight[1]
//   //   ) {
//   //     moveArea.x = canMoveRight[0] - instanceWidth;
//   //   }

//   //   createHorizontal(moveArea.x, moveArea.y);
//   // }

//   // // right
//   // if (clientCursorX >= canMoveRight[0] && clientCursorX <= canMoveRight[1]) {
//   //   moveArea.x = currentRoomBounds.right - config.wall.thickness;
//   //   if (
//   //     clientCursorY >= canMoveBottom[0] - instanceWidth &&
//   //     clientCursorY <= canMoveBottom[1]
//   //   ) {
//   //     moveArea.y = canMoveBottom[0] - instanceWidth;
//   //   }

//   //   createVertical(moveArea.x, moveArea.y);
//   // }

//   // 门的边界
//   // const bounds = WI.getBounds();

//   // 计算窗户存在的区域
//   // if (absAngle !== 90) {
//   //   switch (angle) {
//   //     case 0:
//   //       moveArea.y = WI.y - doorThickness;
//   //       break;
//   //     case 180:
//   //       moveArea.y = WI.y;
//   //       break;
//   //   }
//   //   // 限制x轴移动在墙范围内
//   //   moveArea.x = calculateMoveXDistance(moveArea.x, bounds, instanceWidth);
//   //   door.position.set(moveArea.x, moveArea.y);
//   // } else if (absAngle === 90) {
//   //   switch (angle) {
//   //     case 90:
//   //       moveArea.x = WI.x;
//   //       break;
//   //     case -90:
//   //       moveArea.x = WI.x - doorThickness;
//   //       break;
//   //   }

//   //   moveArea.y = calculateMoveYDistance(clientCursorY, bounds, instanceWidth);

//   //   door.angle = 90;
//   //   door.position.set(moveArea.x + doorThickness, moveArea.y);
//   // }
// };

// // 绘制房间背景
// const handleDrawLayoutBackground = () => {
//   const bounds = wallContainer.getBounds();
//   const wallMask = new PIXI.Graphics()
//     .beginFill(0xffffff, 1)
//     .drawRect(bounds.x, bounds.y, bounds.width, bounds.height);
//   const floorBackground = new PIXI.Graphics();
//   for (let y = 0; y < bounds.height / 100; y++) {
//     const floorSprite = new PIXI.Sprite(floor);
//     floorSprite.width = 100;
//     floorSprite.height = 100;
//     floorSprite.y = y * 100;
//     floorBackground.addChild(floorSprite);
//     for (let x = 0; x < bounds.width / 100; x++) {
//       const floorSprite = new PIXI.Sprite(floor);
//       floorSprite.width = 100;
//       floorSprite.height = 100;
//       floorSprite.y = y * 100;
//       floorSprite.x = x * 100;
//       floorBackground.addChild(floorSprite);
//     }
//   }
//   floorBackground.x = bounds.x;
//   floorBackground.y = bounds.y;
//   floorBackground.mask = wallMask;
//   layoutContainer.addChild(floorBackground);
// };

/**
 * @description: 绘制窗户
 * @return {*}
 */
const handleDrawWindow = () => {
  isDraw.value = true
  drawMode.value = 'window'

  windowSelectedInstance.value = null
  isDrawing.value = true
}

/**
 * @description: 绘制门
 * @return {*}
 */
const handleDrawDoor = () => {
  isDraw.value = true
  drawMode.value = 'door'

  doorInstance.value = null
  selectedInstance.value = null
  isDrawing.value = true
}

/**
 * @description: 处理门的方向
 * @return {*}
 */
const handleDoorDirection = () => {
  const door = doorInstance.value
  if (!door) {
    return
  }
  // 翻转
  flipDoor(door)
  // 清空上次选中区域
  selectedContainer.removeChildren()
  // 重新渲染
  const selectedArea = createSelectedDoorArea(door, door.getBounds())
  selectedContainer.addChild(selectedArea)
}

/**
 * @description: 删除
 * @return {*}
 */
const handleDelete = () => {
  selectedInstance.value.clear()
  hoverContainer.removeChildren()
  selectedContainer.removeChildren()
}

const handleDrawRoom = () => {
  isDraw.value = true
  drawMode.value = 'room'
  selectedInstance.value = null
  selectedContainer.removeChildren()
}

/**
 * @description: 初始化南北方向
 * @return {*}
 */
const initDirection = () => {
  const direction = new PIXI.Sprite(fx)
  const north = new PIXI.Text('北', {
    fontSize: 24,
    fill: 0x000000,
    align: 'center',
  })
  north.y = 10
  north.x = 64
  const south = new PIXI.Text('南', {
    fontSize: 24,
    fill: 0x000000,
    align: 'center',
  })
  south.y = 150
  south.x = 64
  direction.width = 150
  direction.height = 150
  direction.y = 15
  windowsContainer.addChild(direction)
  windowsContainer.addChild(north)
  windowsContainer.addChild(south)
}

/**
 * @description: 创建贴图纹理
 * @param {*} type
 * @return {*}
 */
const handleCreateTexture = (type: TextureType) => {
  textureType.value = type
  isDraw.value = true
  drawMode.value = 'texture'

  doorInstance.value = null
  selectedInstance.value = null
  isDrawing.value = true
}

const handleExport = () => {
  app.renderer.extract.image(app.stage, 'image/jpeg', 1).then((res) => {
    emits('exportSrc', res.src)
    // res.className = 'layout'
    // const d = document.createElement('div')
    // d.appendChild(res)
    // document.getElementById('previewLayout').appendChild(d)
  })
}

/**
 * @description: 家具旋转
 * @return {*}
 */
const handleRotate = () => {
  // 是贴图时才可以旋转
  if (selectedInstance.value._texture) {
    selectedInstance.value.angle += 90
  }
}

// 挂载绘画容器到背景容器里
container.addChild(wallContainer)
container.addChild(hoverContainer)
container.addChild(selectedContainer)
container.addChild(complementaryContainer)
container.addChild(markingContainer)
container.addChild(windowsContainer)
container.addChild(doorsContainer)
container.addChild(layoutContainer)
container.addChild(roomContainer)
// 舞台监听
app.stage.on('pointerup', onDragEnd)
app.stage.on('pointerupoutside', onDragEnd)
app.stage.addChild(container)

/**
 * 获取元素距离body的偏移量
 * @param element 需要一个dom对象
 */
function offset(element) {
  let l = null
  let t = null
  // l和t上累加
  l += element.offsetLeft // 先把element本身的偏移累加
  t += element.offsetTop
  let parent = element.offsetParent // 这个变量的值有可能是body也有可能是element的已经定位的祖先元素
  while (parent) {
    // parent: 1 : outer, 2 : outer.offsetParent
    if (/*不是ie8*/ !window.navigator.userAgent.includes('MSIE 8')) {
    }
    if (!/MSIE 8/.test(window.navigator.userAgent)) {
      l += parent.clientLeft
      t += parent.clientTop
    }
    l += parent.offsetLeft
    t += parent.offsetTop
    parent = parent.offsetParent // 这行代码就是保证能一直获取到body的。=> 迭代parent这个循环条件
  }
  return { left: l, top: t }
}

// 监听绘画状态 设置鼠标指针
watch(
  () => isDraw.value,
  (isDraw) => {
    if (isDraw) {
      container.cursor = cursorConfig.drawing
    } else {
      container.cursor = 'pointer'
    }
  }
)
onMounted(() => {
  const AppDom: HTMLElement = document.querySelector('#canvas') as HTMLElement
  // 将实例添加到 DOM 中
  AppDom.appendChild(canvasDom)
  setTimeout(() => {
    // 计算canvas 距离屏幕的偏移位置
    canvasOffsetScreenPosition.x = offset(AppDom).left
    canvasOffsetScreenPosition.y = offset(AppDom).top
  }, 1000)
})
initDirection()
</script>

<template>
  <div class="painLayout">
    <div style="display: flex; justify-content: center; align-item: center; height: 100%; padding: 12px">
      <div id="canvas" />
    </div>
    <div class="tools">
      <el-button @click="handleDrawRoom">绘制矩形房间</el-button>
      <el-button
        @click="
          () => {
            isDraw = true
            drawMode = 'wall'

            doorInstance = null
          }
        "
      >
        绘制户型
      </el-button>
      <!-- <el-button @click="handleDrawLayoutBackground">添加背景色</el-button> -->
      <el-button @click="handleDrawDoor">绘制门</el-button>
      <el-button @click="handleDrawWindow">绘制窗</el-button>
      <div class="jy-flex-row">
        <el-input v-model="marking" placeholder="标注名" style="width: 100px" />
        <el-button
          @click="
            () => {
              isDraw = true
              drawMode = 'marking'
            }
          "
        >
          添加标注
        </el-button>
      </div>

      <el-button @click="handleDoorDirection">切换开门方向</el-button>
      <el-button @click="handleDelete">删除</el-button>
      <el-button @click="rectAddBackground('floor')">rect添加木地板背景</el-button>
      <el-button @click="rectAddBackground('whiteFloor')">rect添加地砖背景</el-button>
      <!-- <el-button @click="handleCreateTexture('fx')">创建方向</el-button> -->
      <el-button @click="handleCreateTexture('bed')">添加床</el-button>
      <el-button @click="handleCreateTexture('chufang')">添加厨房</el-button>
      <el-button @click="handleCreateTexture('canzhuo')">添加餐桌</el-button>
      <el-button @click="handleCreateTexture('matong')">添加马桶</el-button>
      <el-button @click="handleCreateTexture('shafa')">添加沙发</el-button>
      <el-button @click="handleCreateTexture('tv')">添加电视</el-button>
      <el-button @click="handleExport">导出</el-button>
      <el-button @click="handleRotate">旋转</el-button>
    </div>
  </div>
  <div id="previewLayout" />
</template>

<style scoped lang="scss">
.painLayout {
  position: relative;
  /* display: flex;
  justify-content: center;
  align-items: center; */
  background-color: #777;
}
#canvas {
  width: 800px;
  height: 800px;
  /* margin-left: 100px; */
}
.tools {
  display: flex;
  flex-direction: column;
  align-items: baseline;
  position: absolute;
  top: 0;
  left: 0%;
}
.block {
  width: 800px;
  height: 800px;
  display: flex;
  justify-content: center;
  align-items: center;
  background-color: #fff;
  border: 1px solid #000;
}
.layout {
  max-width: 700px;
  max-height: 700px;
}
</style>
