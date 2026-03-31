<!--
 * @Author: bowen
 * @Date: 2022-10-09 08:22:32
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-18 14:58:01
 * @Description: 百度地图封装 文档地址:https://lbsyun.baidu.com/cms/jsapi/reference/jsapi_reference_3_0.html#a0b0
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

let map: any = null
const mapRef = ref(null)
const BMap = (window as any).BMap

/**
 * @description:初始化地图
 * @return {*}
 */
const initMap = () => {
  map = new BMap.Map('baidu_map_container')
  // 创建点坐标
  map.centerAndZoom(props.lng && props.lat ? new BMap.Point(props.lng, props.lat) : '长春', props.zoom)
  // 开启鼠标滚轮缩放
  map.enableScrollWheelZoom(props.enableScrollWheelZoom)
  // 监听地图缩放
  map.addEventListener('zoomend', () => {
    // 获取当前层级
    const zoom: any = map.getZoom()
    emits('zoomendListener', zoom)
    // // 行政区视角
    // if (11 <= zoom && zoom < 14) {
    // }
    // // 片区视角下
    // else if (14 <= zoom && zoom < 16) {
    // }
    // // 小区视角下
    // else if (16 <= zoom) {
    // } else {
    // }
  })
  // 监听拖动地图结束时
  map.addEventListener('dragend', () => {
    emits('dragendListener')
  })
  // 监听鼠标移动
  map.addEventListener('mousemove', (e) => {
    emits('mousemove', e)
  })
  // 添加控件
  if (props.scaleCtrl) {
    const scaleCtrl = new BMap.ScaleControl() // 添加比例尺控件
    map.addControl(scaleCtrl)
  }
  if (props.zoomCtrl) {
    const zoomCtrl = new BMap.ZoomControl() // 添加缩放控件
    map.addControl(zoomCtrl)
  }
  emits('ready', { BMap, map })
}

/**
 * @description:导出map实例
 * @return {*}
 */
const getBMap = () => {
  return map
}

onMounted(() => {
  initMap()
})

defineExpose({
  getBMap,
})
</script>

<template>
  <div class="baidu_map">
    <div id="baidu_map_container" ref="mapRef" />
    <slot :map="map" />
  </div>
</template>

<style lang="scss" scoped>
.baidu_map,
#baidu_map_container {
  width: 100%;
  height: 100%;
}
</style>
