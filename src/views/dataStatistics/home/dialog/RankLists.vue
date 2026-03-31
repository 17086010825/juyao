<!--
 * @Description: 排行榜弹窗
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-07 14:23:45
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-10 09:58:50
-->
<script setup lang="ts">
import useDialog from '@/views/dataStatistics/home/hooks/useDialog'
import BroadwisePillar from '@/views/dataStatistics/home/component/echarts/BroadwisePillar.vue'
import HotMap from '@/views/dataStatistics/home/component/echarts/HotMap.vue'
import Pillar from '@/views/dataStatistics/home/component/echarts/Pillar.vue'
import { Scene, HeatmapLayer, Source } from '@antv/l7'
import { GaodeMap } from '@antv/l7-maps'
const props = defineProps({
  type: String, //排行榜类型
})
watchEffect(() => {
  console.log('--------', props.type)
})
const { state } = useDialog()
const hotDialog = ref(null)
const emit = defineEmits(['onCancel'])
const onCancel = () => {
  // hotDialog.value.destroyed()
  emit('onCancel')
}

const tabList = ref([
  { id: 1, name: '全部' },
  { id: 2, name: '二手房交易' },
  { id: 3, name: '新房交易' },
  { id: 4, name: '租赁交易' },
])
const actived = ref(1)
const init = () => {
  const scene = new L7.Scene({
    id: 'mapA',
    map: new L7.GaodeMap({
      style: 'light',
      center: [125.35, 43.88],
      zoom: 14,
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
const handelTab = (index) => {
  actived.value = index + 1
}
onMounted(() => {
  init()
})
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="排行榜"
    width="700px"
    :before-close="onCancel"
  >
    <!-- 新房排行榜 -->
    <div v-if="type === 'newHouse'" class="echart-box">
      <Pillar id-name="pillar-dialog" :show-button="false" />
    </div>
    <!-- 门店业绩排行榜 -->
    <div v-if="type === 'shop'" class="echart-box">
      <BroadwisePillar
        title="门店业绩排行榜"
        id-name="shop-dialog"
        :show-button="false"
      />
    </div>
    <!-- 战区业绩排行榜 -->
    <div v-if="type === 'warZone'" class="echart-box">
      <BroadwisePillar
        title="战区业绩排行榜"
        id-name="warZone-dialog"
        :show-button="false"
      />
    </div>
    <!-- 战区业绩排行榜 -->
    <div v-if="type === 'hot'" class="echart-box">
      111
      <div id="mapA" style="width: 100%; height: 400px"></div>
    </div>
  </el-dialog>
</template>

<style lang="scss" scoped>
.echart-box {
  width: 100%;
  margin-left: 50px;
}
</style>
