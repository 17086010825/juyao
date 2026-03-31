<!--
 * @Author: bowen
 * @Date: 2022-10-09 08:22:32
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-18 15:01:09
 * @Description: 百度地图GL版本封装 文档地址:https://lbsyun.baidu.com/index.php?title=jspopularGL
-->
<script setup lang="ts">
const props = defineProps({
  // 经度
  lng: {
    type: String,
    default: '125.330802',
  },
  // 纬度
  lat: {
    type: String,
    default: '43.917542',
  },
  // 展示级别
  zoom: {
    type: Number,
    default: 12,
  },
  // 开启鼠标滚轮缩放
  enableScrollWheelZoom: {
    type: Boolean,
    default: true,
  },
  scaleCtrl: {
    type: Boolean,
    default: false,
  },
  zoomCtrl: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['zoomendListener', 'dragendListener', 'ready', 'mousemove'])

let mapInstance: any = null
const mapRef = ref(null)
const BMapGL = (window as any).BMapGL

/**
 * @description:初始化地图
 * @return {*}
 */
const initMap = () => {
  mapInstance = new BMapGL.Map('baidu_map_gl_container')
  // 创建点坐标
  mapInstance.centerAndZoom(props.lng && props.lat ? new BMapGL.Point(props.lng, props.lat) : '长春', props.zoom)
  // 开启鼠标滚轮缩放
  mapInstance.enableScrollWheelZoom(props.enableScrollWheelZoom)
  // 监听地图缩放
  mapInstance.addEventListener('zoomend', () => {
    // 获取当前层级
    const zoom: any = mapInstance.getZoom()
    emits('zoomendListener', zoom)
  })
  // 监听拖动地图结束时
  mapInstance.addEventListener('dragend', () => {
    emits('dragendListener')
  })
  // 监听鼠标移动
  mapInstance.addEventListener('mousemove', (e) => {
    emits('mousemove', e)
  })
  // 添加控件
  if (props.scaleCtrl) {
    const scaleCtrl = new BMapGL.ScaleControl() // 添加比例尺控件
    mapInstance.addControl(scaleCtrl)
  }
  if (props.zoomCtrl) {
    const zoomCtrl = new BMapGL.ZoomControl() // 添加缩放控件
    mapInstance.addControl(zoomCtrl)
  }
  emits('ready', { BMapGL, mapInstance })
}

onMounted(() => {
  initMap()
})
</script>

<template>
  <div class="baidu_map_gl">
    <div id="baidu_map_gl_container" ref="mapRef" />
    <slot :map="mapInstance" />
  </div>
</template>

<style lang="scss" scoped>
.baidu_map_gl,
#baidu_map_gl_container {
  width: 100%;
  height: 100%;
}
</style>
