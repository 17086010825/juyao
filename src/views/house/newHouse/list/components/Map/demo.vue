<!--
 * @Author: bowen
 * @Date: 2022-11-04 08:25:17
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-17 13:42:37
 * @Description: file content
-->
<script setup lang="ts">
import BaiduMapVue from '@/components/BaiduMap/BaiduMap.vue'
// import useMapStore from './store/useMapStore'
import PolygonVue from '@/components/BaiduMap/components/overlays/Polygon.vue'
import RegionSearchVue from '@/components/linkage/RegionSearch.vue'

const BMap = (window as any).BMap

// const mapStore = useMapStore()

const mapInstance = ref(null)

const mapRef = ref(null)

// 鼠标所在经纬度
const mouseLocation = reactive({ lng: 0, lat: 0 })

// 行政区多边形列表
const regionPolygon = ref([
  {
    butPcPerm: null,
    code: '220103',
    codeProvince: 22,
    codeTerritory: 2201,
    createBy: '1583249913326686210',
    createByName: null,
    createTime: '2022-11-03 10:29:08',
    id: '1587995257625182209',
    name: '二道区',
    position:
      '125.34681099999985,43.821978253262145;125.21917999999982,43.80865624965558;125.33013799999985,43.76242223629625;125.34681099999985,43.821978253262145;',
    positionX: 125.37608,
    positionY: 43.882979,
    version: 0,
  },
])
// 多边形拖动状态
const polygonDragging = ref(false)

// 高亮多边形数据的id
const heightLightPolygonId = ref(null)
// 高亮多边形唯一标识
const heightLightPolygon = ref(null)

const height = ref(0)

/**
 * @description: 地图缩放
 * @param {*} zoom
 * @return {*}
 */
const handleZoomendListener = (zoom) => {
  console.log(zoom)
}

const onSearch = () => {
  // console.log(mapStore)
}
const onReset = () => {
  // console.log(mapStore)
}

/**
 * @description: 格式化数据 position 成 地图所需要的paths
 * @param {*} arr
 * @return {*}
 */
const formatPosition2Path = (arr) => {
  const paths = []
  arr.split(';').forEach((i) => {
    if (i) {
      paths.push({
        lng: i.split(',')[0],
        lat: i.split(',')[1],
      })
    }
  })

  return paths
}

/**
 * @description: 格式化数据 paths 成 数据所需要的position
 * @param {*} arr
 * @return {*}
 */
const formatPath2Position = (arr) => {
  let position = ''
  arr.forEach((item) => {
    const text = `${item.lng},${item.lat};`
    position += text
  })

  return String(position)
}

/**
 * @description:鼠标按下
 * @param {*} e
 * @return {*}
 */
const handleMouseDown = (e) => {
  // 有高亮多边形id时
  if (heightLightPolygonId.value) {
    // 多边形启用移动
    polygonDragging.value = true
    // 地图禁用移动
    mapInstance.value.disableDragging()
  }
}

/**
 * @description: 地图监听鼠标移动
 * @param {*} e
 * @return {*}
 */
const handleMousemove = (e) => {
  // 高亮多边形id为空时跳出
  if (!heightLightPolygonId.value) {
    return
  }
  // 多边形移动状态为true时
  if (polygonDragging.value) {
    // 当鼠标位置为空时 第一次移动赋值经纬度
    if (mouseLocation.lng === 0 && mouseLocation.lat === 0) {
      mouseLocation.lng = e.point.lng
      mouseLocation.lat = e.point.lat
      return
    }

    // 获取当前选中多边形的数据
    const current = regionPolygon.value.find((v) => v.id === heightLightPolygonId.value)

    // 格式化position数据成paths
    const fPosition = formatPosition2Path(current.position)

    // 当前鼠标移动的point 减去 上次鼠标经纬度
    const newLat = e.point.lat - mouseLocation.lat
    const newLng = e.point.lng - mouseLocation.lng

    // 赋值新的经纬度
    fPosition.forEach((item) => {
      item.lng = Number(item.lng) + newLng
      item.lat = Number(item.lat) + newLat
    })

    // 将path转为position数据
    const pPosition = formatPath2Position(fPosition)

    // 赋值position数据给当前数据，数据变化时可以动态改变多边形位置
    current.position = pPosition

    // 鼠标经纬度更新
    mouseLocation.lng = e.point.lng
    mouseLocation.lat = e.point.lat
    return
  }

  // 多边形移动状态为false时,鼠标经纬度有值时,清空鼠标经纬度
  if (mouseLocation.lng !== 0 || mouseLocation.lat !== 0) {
    mouseLocation.lng = 0
    mouseLocation.lat = 0
  }
}

/**
 * @description:鼠标抬起
 * @return {*}
 */
const handleMouseUp = () => {
  // 多边形移动状态设为false
  polygonDragging.value = false
  // 地图启用移动
  mapInstance.value.enableDragging()
}

/**
 * @description:多边形点击
 * @param {*} item
 * @return {*}
 */
const handlePolygonClick = (e, item) => {
  // 点击的是同一个多边形
  if (heightLightPolygonId.value === item.id) {
    // 取消高亮
    heightLightPolygonId.value = null
    // 取消唯一标识da
    heightLightPolygon.value = null
  } else if (!heightLightPolygonId.value) {
    // 首次高亮 赋值id
    heightLightPolygonId.value = item.id
    // 赋值map数据的唯一标识da
    heightLightPolygon.value = e.currentTarget.da
  }
}

/**
 * @description: 覆盖物的属性发生变化时触发
 * @param {*} e
 * @return {*}
 */
const handleUpdatePolygonPath = (e) => {
  // 已选中状态才进行更新
  if (heightLightPolygonId.value) {
    const current = regionPolygon.value.find((v) => v.id === heightLightPolygonId.value)
    // 当发生变化的数据和唯一标识的数据对应上时 更新坐标点
    if (heightLightPolygon.value === e.currentTarget.da) {
      // 更新坐标点
      current.position = formatPath2Position(e.target.getPath())
    }
  }
}

/**
 * @description: 地图准备就绪
 * @param {*} BMap
 * @param {*} map
 * @return {*}
 */
const handleMapReady = ({ BMap, map }) => {
  mapInstance.value = map
}

onMounted(() => {
  const clientHeight = document.documentElement.clientHeight
  const navBarHeight = 48 + 38 + 15 + 40 + 54 + 16 + 9
  height.value = clientHeight - navBarHeight
})
</script>

<template>
  <!-- <el-button @click="handleAdd">添加</el-button> -->
  <div class="searchBar">
    <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
      <template #show>
        <QueryItem label="楼盘名称">
          <!--          <el-input v-model="mapStore.params.villageName" placeholder="请输入楼盘名称" />-->
        </QueryItem>
        <QueryItem label="行政区搜索">
          <RegionSearchVue />
        </QueryItem>
      </template>
    </QueryBox>
  </div>
  <div class="home" :style="{ height: height + 'px' }">
    <BaiduMapVue
      ref="mapRef"
      @zoomend-listener="handleZoomendListener"
      @ready="handleMapReady"
      @mousemove="handleMousemove"
    >
      <PolygonVue
        v-for="item in regionPolygon"
        :key="item.id"
        :path="formatPosition2Path(item.position)"
        :editing="heightLightPolygonId === item.id"
        :map-instance="mapInstance"
        :stroke-color="heightLightPolygonId === item.id ? '#e7504f' : '#6e95e7'"
        @mousedown="handleMouseDown"
        @mouseup="handleMouseUp"
        @click="(e) => handlePolygonClick(e, item)"
        @lineupdate="handleUpdatePolygonPath"
      />
    </BaiduMapVue>
  </div>
</template>

<style lang="scss" scoped></style>
