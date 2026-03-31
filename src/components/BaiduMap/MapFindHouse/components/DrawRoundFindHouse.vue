<!--
 * @Author: bowen
 * @Date: 2022-07-29 10:43:33
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-09 11:21:11
 * @Description: 画圈找房
-->
<script setup lang="ts">
import drawIcon from '@/assets/draw.png'
import { offset } from '@/utils/utils';

const BMapGL = (window as any).BMapGL
const props = defineProps({
  mapRef: {
    type: Object,
    default: {},
  },
  markers: {
    type: Array,
    default: () => {
      return []
    },
  },
})

const emits = defineEmits(['drawSearch', 'drawing'])

const state = reactive({
  // 画圈完成后生成的多边形
  polygonAfterDraw: null,
  // 是否处于鼠标左键按下状态下
  isMouseDown: false,

  // 存储画出折线点的数组
  polyPointArray: [] as any,

  // 上次操作画出的折线
  lastPolyLine: null,

  // 存储地图上marker的数组
  markerList: [],
})

const offsetPosition = reactive({
  left: 0,
  top: 0
})

// 画图状态
const isInDrawing = ref(false)

/**
 * @description: 鼠标点击事件开始
 * @param {*} e
 * @return {*}
 */
const mousedownEvent = (e: any): any => {
  //   节点为地图mask时 如果处于画圈状态下,清空上次画圈的数据结构,设置isMouseDown进入画圈鼠标按下状态
  if (e.target.id === 'mask' && isInDrawing.value) {
    // 清空地图上画的折线和圈
    props.mapRef.removeOverlay(state.polygonAfterDraw)
    props.mapRef.removeOverlay(state.lastPolyLine)
    state.polyPointArray = []
    state.lastPolyLine = null
    state.isMouseDown = true
  }
}

/**
 * @description: 鼠标移动划线状态
 * @param {*} e
 * @return {*}
 */
const mouseMoveEvent = (e: any): any => {
  //  节点为地图mask时 在鼠标左键点住时执行
  if (e.target.id === 'mask' && state.isMouseDown) {
    // 通过屏幕像素转换成经纬度坐标 !!!注意:之所以用window监听鼠标事件 是因为地图监听不了mouseup事件
    // 所以只能通过监听window鼠标滑过的像素地址 通过地图转换方法转换成经纬度坐标 在进行之后的处理
    const location: any = props.mapRef.pixelToPoint(new BMapGL.Pixel(e.x - offsetPosition.left, e.y - offsetPosition.top))
    // 创建经纬度坐标 并push到划线列表里
    state.polyPointArray.push(new BMapGL.Point(location.lng, location.lat))
    // 除去上次的画线
    if (state.lastPolyLine) {
      props.mapRef.removeOverlay(state.lastPolyLine)
    }
    // 根据已有的路径数组构建画出的折线
    const polylineOverlay = new BMapGL.Polyline(state.polyPointArray, {
      strokeColor: '#00ae66',
      strokeOpacity: 1,
      strokeWeight: 5,
      enableClicking: false,
    })
    // 添加新的画线到地图上
    props.mapRef.addOverlay(polylineOverlay)
    // 更新上次画线条
    state.lastPolyLine = polylineOverlay
  }
}

/**
 * @description: 鼠标抬起事件
 * @param {*} e
 * @return {*}
 */
const mouseupEvent = (e: any): any => {
  // 节点为地图mask时 处于画圈状态下 且鼠标是按下状态
  if (e.target.id === 'mask' && isInDrawing.value && state.isMouseDown) {
    // 退出画线状态
    state.isMouseDown = false
    // // 添加多边形覆盖物,设置为禁止点击
    const polygon = new BMapGL.Polygon(state.polyPointArray, {
      strokeColor: '#00ae66',
      strokeOpacity: 1,
      fillColor: '#00ae66',
      fillOpacity: 0.3,
      enableClicking: false,
    })
    props.mapRef.addOverlay(polygon)

    // 保存多边形,用于后续删除该多边形
    state.polygonAfterDraw = polygon

    // 计算房屋对于多边形的包含情况
    const markerPoints = calculateEstateContainedInPolygon()
    emits('drawSearch', markerPoints)
    isInDrawing.value = false
  }
}

/**
 * @description: 计算地图上点的包含状态
 * @return {*}
 */
const calculateEstateContainedInPolygon = (): any => {
  const polygon: any = state.polygonAfterDraw
  // 得到多边形的点数组
  const pointArray = polygon.getPath()
  // 获取多边形的外包矩形
  const bound = polygon.getBounds()
  // 在多边形内的点的数组
  const pointInPolygonArray = []
  // 计算每个点是否包含在该多边形内
  const markerList: any = props.markers || []
  for (const element of markerList) {
    if (element.longitude && element.latitude) {
      const markerPoint = new BMapGL.Point(element.longitude, element.latitude)
      if (isPointInPolygon(markerPoint, bound, pointArray)) {
        pointInPolygonArray.push(element)
      }
    }
  }
  const estateListAfterDrawing = pointInPolygonArray.map((item) => {
    return item
  })
  return estateListAfterDrawing
}

/**
 * @description: 判定一个点是否包含在多边形内
 * @param {*} point
 * @param {*} bound
 * @param {*} pointArray
 * @return {*}
 */
const isPointInPolygon = (
  point: { lng: number; lat: number },
  bound: { containsPoint: (arg0: any) => any },
  pointArray: string | any[]
): any => {
  // 首先判断该点是否在外包矩形内，如果不在直接返回false
  if (!bound.containsPoint(point)) {
    return false
  }

  // 如果在外包矩形内则进一步判断
  // 该点往右侧发出的射线和矩形边交点的数量,若为奇数则在多边形内，否则在外
  let crossPointNum = 0
  for (let i = 0; i < pointArray.length; i++) {
    // 获取2个相邻的点
    const p1 = pointArray[i]
    const p2 = pointArray[(i + 1) % pointArray.length]

    // 如果点相等直接返回true
    if ((p1.lng === point.lng && p1.lat === point.lat) || (p2.lng === point.lng && p2.lat === point.lat)) {
      return true
    }

    // 如果point在2个点所在直线的下方则continue
    if (point.lat < Math.min(p1.lat, p2.lat)) {
      continue
    }

    // 如果point在2个点所在直线的上方则continue
    if (point.lat >= Math.max(p1.lat, p2.lat)) {
      continue
    }

    // 有相交情况:2个点一上一下,计算交点
    // 特殊情况2个点的横坐标相同
    let crossPointLng = null
    if (p1.lng === p2.lng) {
      crossPointLng = p1.lng
    } else {
      // 计算2个点的斜率
      const k = (p2.lat - p1.lat) / (p2.lng - p1.lng)
      // 得出水平射线与这2个点形成的直线的交点的横坐标
      crossPointLng = (point.lat - p1.lat) / k + p1.lng
    }

    // 如果crossPointLng的值大于point的横坐标则算交点(因为是右侧相交)
    if (crossPointLng > point.lng) {
      crossPointNum++
    }
  }

  // 如果是奇数个交点则点在多边形内
  return crossPointNum % 2 === 1
}

// 监听鼠标事件
window.addEventListener('mousedown', mousedownEvent)
window.addEventListener('mousemove', mouseMoveEvent)
window.addEventListener('mouseup', mouseupEvent)

/**
 * @description: 点击画图按钮
 * @return {*}
 */
const onDrawClick = (): any => {
  const zoom = props.mapRef.getZoom()

  // // 新房：画圈找房只能在小区视角下使用
  // if (type === 1 && zoom < 14) {
  //     return $message.warning('比例尺处于2公里以下才能使用画圈找房功能!')
  // }

  // // 二手、租赁
  // if ([2, 3].includes(type) && zoom < 16) {
  //     return $message.warning('比例尺处于500米以下才能使用画圈找房功能!')
  // }

  // 退出画圈找房
  if (isInDrawing.value) {
    // 恢复地图移动点击等操作
    props.mapRef.enableDragging()
    props.mapRef.enableScrollWheelZoom()
    props.mapRef.enableDoubleClickZoom()
    props.mapRef.enableKeyboard()
    props.mapRef.setDefaultCursor('default')

    // 清空地图上画的折线和圈
    props.mapRef.removeOverlay(state.polygonAfterDraw)
    props.mapRef.removeOverlay(state.lastPolyLine)
    state.polyPointArray = []
    state.lastPolyLine = null

    emits('drawing', false)
  } else {
    // 禁止地图移动点击等操作
    props.mapRef.disableDragging()
    props.mapRef.disableScrollWheelZoom()
    props.mapRef.disableDoubleClickZoom()
    props.mapRef.disableKeyboard()
    props.mapRef.setDefaultCursor('crosshair')
    emits('drawing', true)
  }

  // 设置标志位进入画圈状态
  isInDrawing.value = !isInDrawing.value
}
onMounted(() => {
  const map = document.getElementById('baidu_map_gl_container')
  offsetPosition.left = offset(map).left
  offsetPosition.top = offset(map).top
})
</script>
<template>
  <div :class="isInDrawing ? 'drawing' : ''" class="drawRoundFindMap jy-align-center">
    <div class="btn jy-align-center" @click="onDrawClick">
      <img :src="drawIcon" alt="" class="map" />
      <span>{{ isInDrawing ? '退出画圈找房' : '画圈找房' }}</span>
    </div>
  </div>
</template>
<style lang="scss" scoped>
// @import '@/styles/common.scss';

.drawRoundFindMap {
  // background: #fff;
  position: absolute;
  right: 42px;
  top: 12px;
  height: 32px;
  padding: 10px;
  box-shadow: 0 0 8px 0 rgb(0 0 0 / 8%);
  z-index: 999;
  background-color: rgba(240, 65, 52, 0.9);
  color: #fff;
  border-radius: 5px;

  .btn {
    img {
      padding-right: 4px;
      object-fit: cover;
    }

    &:hover {
      cursor: pointer;
      opacity: 0.7;
    }
  }
}

.drawing {
  background-color: rgba(240, 65, 52, 0.9);
}
</style>
