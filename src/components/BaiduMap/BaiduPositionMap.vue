<!--
 * @Description: 基于BaiduMap的小区检索，经纬度定位组件
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-09 14:40:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-09 18:16:49
-->
<script setup lang="ts">
import locationImg from '@/assets/address.png'
import BaiduMapVue from '@/components/BaiduMap/BaiduMap.vue'

const BMap = (window as any).BMap

type MapPointType = {
  lng: number
  lat: number
  address?: string
}

const props = defineProps({
  // 经度
  lng: {
    type: Number,
    default: null,
  },
  // 纬度
  lat: {
    type: Number,
    default: null,
  },
})

const state = reactive({
  activeIndex: null,
  searchText: null, // 检索关键字
  markerLng: null, // 经度
  markerLat: null, // 纬度
  searchList: [], // 检索结果
  address: null,
})

const mapRef = ref(null)
const emits = defineEmits(['change'])

// 关键字检索
const handleSearch = () => {
  const map = mapRef.value.getBMap()
  const options = {
    onSearchComplete(results) {
      // 判断状态是否正确
      if (local.getStatus() === 0) {
        const list = []
        for (let i = 0; i < results.getCurrentNumPois(); i++) {
          list.push({
            title: results.getPoi(i).title,
            address: results.getPoi(i).address,
            point: results.getPoi(i).point,
          })
        }
        state.searchList = list
      }
    },
  }
  const local = new BMap.LocalSearch(map, options)
  local.search(state.searchText)
}

// 下拉面板检索定位
const handleSelect = (row, index) => {
  state.address = row.address
  initMarker({ lng: row.point.lng, lat: row.point.lat, address: row.address }, index)
}

// 设置标注问文本信息
function setMarkerLabel(map, marker, address) {
  //文字标签
  const label = new BMap.Label(address, { offset: new BMap.Size(-50, 35) })
  label.setStyle({
    borderRadius: '1px',
    color: '#fff',
    background: '#ff3947',
    fontSize: '14px',
    padding: '2px 6px',
    border: 'none',
    height: '20px',
    lineHeight: '15px',
    fontFamily: '微软雅黑',
  })
  marker.setLabel(label)
}

function initMarker(mPoint: MapPointType, index: number) {
  const map = mapRef.value.getBMap()

  //自定义点的样式
  const icon = new BMap.Icon(locationImg, new BMap.Size(32, 32))
  const point = new BMap.Point(mPoint.lng, mPoint.lat)
  const marker = new BMap.Marker(point, {
    enableDragging: true,
    icon,
  })

  state.markerLng = Number(mPoint.lng).toFixed(6)
  state.markerLat = Number(mPoint.lat).toFixed(6)
  map.clearOverlays()
  map.addOverlay(marker)
  map.centerAndZoom(point, 18)

  marker.addEventListener('dragend', (e) => {
    const markerLng = e.latLng?.lng || e.point?.lng
    const markerLat = e.latLng?.lat || e.point?.lat

    let address = null
    const point = new BMap.Point(markerLng, markerLat)
    const myGeo = new BMap.Geocoder({ extensions_town: true })
    myGeo.getLocation(point, (GeocoderResult) => {
      if (GeocoderResult) {
        address = GeocoderResult.address
        map.clearOverlays(marker)
      }
      state.markerLng = markerLng
      state.markerLat = markerLat
      state.address = address

      // 设置标注问文本信息
      initMarker({ lng: markerLng, lat: markerLat, address }, null)
    })
  })

  // 选择左侧地址时设置标注信息
  if (mPoint.address) {
    setMarkerLabel(map, marker, mPoint.address)
  }

  if (!Number.isNaN(index)) {
    state.activeIndex = index
  }
}

watch(
  () => state.markerLng,
  (nVal) => {
    emits('change', { lng: +nVal, lat: +state.markerLat, address: state.address })
  }
)

watch(
  () => state.markerLat,
  (nVal) => {
    emits('change', { lng: +state.markerLng, lat: +nVal, address: state.address })
  }
)

onMounted(() => {
  if (props.lng && props.lat) {
    initMarker({ lng: props.lng, lat: props.lat }, null)
  }
})
</script>

<template>
  <div class="search-position-container">
    <div class="header">
      <label class="label">小区检索：</label>
      <el-input v-model="state.searchText" style="width: 200px" placeholder="小区名称" @keyup.enter="handleSearch" />
      <label class="label">经度:</label>
      <el-input v-model="state.markerLng" style="width: 120px" placeholder="经度" />
      <label class="label">纬度:</label>
      <el-input v-model="state.markerLat" style="width: 120px" placeholder="纬度" />
    </div>
    <div v-if="state.searchText" class="search-select">
      <div
        v-for="(item, index) in state.searchList"
        :key="index"
        class="select-item"
        :class="state.activeIndex === index ? 'active' : ''"
        @click="handleSelect(item, index)"
      >
        <div class="select-item-title">{{ item.title }}</div>
        <div class="select-item-address">{{ item.address }}</div>
      </div>
    </div>
    <BaiduMapVue ref="mapRef" />
    <slot />
  </div>
</template>

<style lang="scss" scoped>
.search-position-container {
  position: relative;
  height: 600px;
  .header {
    min-width: 650px;
    display: flex;
    align-items: center;
    gap: 20px;
    position: absolute;
    top: 10px;
    left: 34px;
    z-index: 9999;
    background: #fff;
    padding: 10px;
    border-radius: 4px;
  }
  .search-select {
    position: absolute;
    top: 60px;
    left: 32px;
    width: 302px;
    z-index: 99999;
    background: rgba(255, 255, 255, 0.7);
    .active {
      color: #f44336;
      background-color: rgba(33, 150, 243, 0.5);
    }
    .select-item {
      border-bottom: 1px dashed #ccc;
      padding-bottom: 5px;
      padding-left: 10px;
      &:hover {
        cursor: pointer;
        background-color: rgba(33, 150, 243, 0.5);
      }
      // .title {
      // }
      // .address {
      // }
    }
  }
}
</style>
