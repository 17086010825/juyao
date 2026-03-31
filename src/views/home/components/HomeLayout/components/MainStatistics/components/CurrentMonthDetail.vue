<!--
 * @Author: bowen
 * @Date: 2023-04-20 10:22:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 15:58:34
 * @Description: 本月业绩详情
-->
<script setup lang="ts">
import { Bullet } from '@antv/g2plot'

const props = defineProps({
  visible: Boolean,
})
const emits = defineEmits(['close'])
const init = () => {
  const data = [
    {
      title: '重庆',
      ranges: [30, 90, 120],
      measures: [65],
      target: 80,
    },
    {
      title: '杭州',
      ranges: [30, 90, 120],
      measures: [50],
      target: 100,
    },
    {
      title: '广州',
      ranges: [30, 90, 120],
      measures: [40],
      target: 85,
    },
    {
      title: '深圳',
      ranges: [30, 90, 120],
      measures: [50],
      target: 100,
    },
  ]

  const bulletPlot = new Bullet('bullet', {
    data,
    measureField: 'measures',
    rangeField: 'ranges',
    targetField: 'target',
    xField: 'title',
    color: {
      range: ['#FFbcb8', '#FFe0b0', '#bfeec8'],
      measure: '#5B8FF9',
      target: '#39a3f4',
    },
    label: {
      measure: {
        position: 'middle',
        style: {
          fill: '#fff',
        },
      },
    },
    xAxis: {
      line: null,
    },
    yAxis: false,
    // 自定义 legend
    legend: {
      custom: true,
      position: 'bottom',
      items: [
        {
          value: '差',
          name: '差',
          marker: { symbol: 'square', style: { fill: '#FFbcb8', r: 5 } },
        },
        {
          value: '良',
          name: '良',
          marker: { symbol: 'square', style: { fill: '#FFe0b0', r: 5 } },
        },
        {
          value: '优',
          name: '优',
          marker: { symbol: 'square', style: { fill: '#bfeec8', r: 5 } },
        },
        {
          value: '实际值',
          name: '实际值',
          marker: { symbol: 'square', style: { fill: '#5B8FF9', r: 5 } },
        },
        {
          value: '目标值',
          name: '目标值',
          marker: { symbol: 'line', style: { stroke: '#39a3f4', r: 5 } },
        },
      ],
    },
  })

  bulletPlot.render()
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      setTimeout(() => {
        init()
      }, 1000)
    }
  },
)
</script>

<template>
  <el-dialog :model-value="visible" @close="emits('close')">
    <template #header>
      <div class="jy-align-baseline">
        <div class="title">本月业绩</div>
        <div class="sub">更新时间:2023.04.07 14:09:10</div>
      </div>
    </template>
    <div id="bullet" style="width: 100%; height: 180px"></div>
  </el-dialog>
</template>

<style scoped lang="scss">
.title {
  font-size: 24px;
  font-family: PingFangSC-Semibold, PingFang SC;
  font-weight: 600;
  color: #1f2329;
}
.sub {
  font-size: 14px;
  font-family: PingFangSC-Regular, PingFang SC;
  font-weight: 400;
  color: #85888c;
  margin-left: 12px;
}
</style>
