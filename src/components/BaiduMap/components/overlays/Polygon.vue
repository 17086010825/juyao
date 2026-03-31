<!--
 * @Author: bowen
 * @Date: 2022-11-15 13:47:33
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-16 13:59:03
 * @Description: 多边形
-->

<script setup lang="ts">
import binEvent from '../base/bindEvent'

import { createPoint } from '../base/factory'

import type { Location } from '@/components/BaiduMap/map'

const props = defineProps({
  mapInstance: { type: Object },
  path: {
    type: Array as PropType<Location[]>,
    default() {
      return []
    },
  },
  strokeColor: {
    type: String,
  },
  strokeWeight: {
    type: Number,
  },
  strokeOpacity: {
    type: Number,
  },
  strokeStyle: {
    type: String,
  },
  fillColor: {
    type: String,
  },
  fillOpacity: {
    type: Number,
  },
  massClear: {
    type: Boolean,
    default: true,
  },
  clicking: {
    type: Boolean,
    default: true,
  },
  editing: {
    type: Boolean,
    default: false,
  },
})

const polygonInstance = ref(null)
// 全局baidu map
const BMap = (window as any).BMap

// 透传绑定事件
const attrs = useAttrs()

watch(
  () => props.path,
  (val) => {
    // https://gitee.com/BuddhistMonk/vue-baidu-map/blob/master/components/overlays/Polygon.vue
    // vue baidu map 这里调用的是this.reload()
    if (val?.length && polygonInstance.value) {
      polygonInstance.value.setPath(val.map((i) => createPoint(BMap, { lng: i.lng, lat: i.lat })))
    }
  },
  { deep: true }
)

watch(
  () => props.strokeColor,
  (val) => {
    polygonInstance.value.setStrokeColor(val)
  }
)

watch(
  () => props.strokeOpacity,
  (val) => {
    polygonInstance.value.setStrokeWeight(val)
  }
)

watch(
  () => props.strokeStyle,
  (val) => {
    polygonInstance.value.setStrokeStyle(val)
  }
)

watch(
  () => props.fillColor,
  (val) => {
    polygonInstance.value.setFillColor(val)
  }
)

watch(
  () => props.fillOpacity,
  (val) => {
    polygonInstance.value.setFillOpacity(val)
  }
)

watch(
  () => props.editing,
  (val) => {
    val ? polygonInstance.value.enableEditing() : polygonInstance.value.disableEditing()
  }
)

// watch(
//   () => props.clicking,
//   (val) => {}
// )

onMounted(() => {
  nextTick(() => {
    const {
      mapInstance,
      path,
      strokeColor,
      strokeWeight,
      strokeOpacity,
      strokeStyle,
      fillColor,
      fillOpacity,
      editing,
      massClear,
      clicking,
    } = props
    const overlay = new BMap.Polygon(
      path.map((item) => createPoint(BMap, { lng: item.lng, lat: item.lat })),
      {
        strokeColor,
        strokeWeight,
        strokeOpacity,
        strokeStyle,
        fillColor,
        fillOpacity,
        enableMassClear: massClear,
        enableClicking: clicking,
      }
    )
    polygonInstance.value = overlay
    mapInstance.addOverlay(overlay)

    binEvent(overlay, 'polygon', attrs)
    editing ? overlay.enableEditing() : overlay.disableEditing()
  })
})
</script>
<template>
  <div />
</template>
