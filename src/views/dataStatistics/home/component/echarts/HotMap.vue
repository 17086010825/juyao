<!--
 * @Description: 热点地图
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-03 15:07:09
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-10 10:13:09
-->

<script setup lang="ts">
import { Scene, HeatmapLayer, Source } from '@antv/l7'
import { GaodeMap } from '@antv/l7-maps'
const props = defineProps({
  showButton: {
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits(['handelRank'])
const tabList = ref([
  { id: 1, name: '全部' },
  { id: 2, name: '二手房交易' },
  { id: 3, name: '新房交易' },
  { id: 4, name: '租赁交易' },
])
const actived = ref(1)
const init = () => {
  const scene = new L7.Scene({
    id: 'map',
    map: new L7.GaodeMap({
      style: 'light',
      center: [125.35, 43.88],
      zoom: 10,
    }),
  })
  scene.on('loaded', () => {
    const data = [
      {
        lng: 125.35,
        lat: 43.88,
        abc: 0,
      },
      {
        lng: 125.3512,
        lat: 43.8811,
        abc: 2,
      },
      {
        lng: 125.3511,
        lat: 43.881,
        abc: 2,
      },
      {
        lng: 125.35122222,
        lat: 43.881111,
        abc: 5,
      },
      {
        lng: 125.3411111,
        lat: 43.8719999,
        abc: 4,
      },
      {
        lng: 125.354444,
        lat: 43.88444,
        abc: 2,
      },
      {
        lng: 125.35199,
        lat: 43.881010177,
        abc: 4,
      },
      {
        lng: 125.351010145,
        lat: 43.88101,
        abc: 5,
      },
      {
        lng: 125.351012122,
        lat: 43.881012188,
        abc: 1,
      },
      {
        lng: 125.3510115,
        lat: 43.8810199,
        abc: 9,
      },
    ]
    const layer = new L7.HeatmapLayer()
      .source(data, {
        parser: {
          type: 'json',
          x: 'lng',
          y: 'lat',
        },
      })
      .shape('heatmap')
      .size('abc', [0, 1.0]) // weight映射通道
      .style({
        intensity: 2,
        radius: 10,
        rampColors: {
          colors: [
            '#FF4818',
            '#F7B74A',
            '#FFF598',
            '#91EABC',
            '#2EA9A1',
            '#206C7C',
          ].reverse(),
          positions: [0, 0.2, 0.4, 0.6, 0.8, 1.0],
        },
      })

    scene.addLayer(layer)
  })
}
const destroyed = () => {
  const scene = new L7.Scene({
    id: props.idName,
    map: new L7.GaodeMap({
      style: 'light',
      center: [125.35, 43.88],
      zoom: 14,
    }),
  })
  scene.destroy()
}
const handelTab = (index) => {
  actived.value = index + 1
}
onMounted(() => {
  init()
})

defineExpose({
  destroyed,
})
</script>

<template>
  <div class="hot-map">
    <div class="title">
      <span>房产交易小区热点</span>
      <el-button
        v-if="showButton"
        link
        type="primary"
        class="to-detail"
        @click="emit('handelRank')"
        >历史统计 ></el-button
      >
    </div>
    <div class="tab-box">
      <div
        :class="['tab', index === actived - 1 ? 'actived' : '']"
        v-for="(item, index) in tabList"
        @click="handelTab(index)"
      >
        {{ item.name }}
      </div>
    </div>
    <div class="map-page">
      <div id="map" style="width: 100%; height: 400px"></div>
    </div>
  </div>
</template>
<style scoped lang="scss">
.map-page {
  position: relative;
  width: 100%;
  height: 100%;
}
.title {
  display: flex;
  justify-content: space-between;
  margin-bottom: 10px;
  color: #1f2329;
  font-size: 16px;
  font-weight: bold;
  .to-detail {
    cursor: pointer;
    z-index: 99;
  }
}
.tab-box {
  display: flex;
  justify-content: center;
  margin-bottom: 10px;
  .tab {
    margin-right: 40px;
    cursor: pointer;
  }
}
.actived {
  color: #008cff;
}
</style>
