<!--
 * @Description: 展示位置
 * @Date: 2023-01-11 10:33:36
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 11:00:02
 * @FilePath: \juyao-platform\src\components\BaiduMap\ShowAddressMap.vue
-->
<script lang="ts" setup>
import BaiduMapVue from '@/components/BaiduMap/BaiduMap.vue'
const props = defineProps({
  lat: String,
  lng: String,
})
const mapRefAddress = ref(null)
const BMap = (window as any).BMap

const init = () => {
  console.log('🚀 ~ file: ShowAddressMap.vue:19 ~ init ~ mapRefAddress', mapRefAddress)

  const map = mapRefAddress.value.getBMap()
  const point = new BMap.Point(props.lng, props.lat)
  const marker = new BMap.Marker(point, {
    enableDragging: true,
  })
  map.addOverlay(marker)
  setTimeout(() => {
    map.centerAndZoom(point, 17)
  }, 300)
}
onMounted(() => {
  init()
})
</script>
<template>
  <div class="map-address">
    <BaiduMapVue ref="mapRefAddress" />
  </div>
</template>
<style lang="scss" scoped>
.map-address {
  height: 600px;
}
</style>
