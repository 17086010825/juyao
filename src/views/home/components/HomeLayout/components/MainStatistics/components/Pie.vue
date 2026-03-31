<!--
 * @Author: bowen
 * @Date: 2023-04-20 10:22:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 13:28:45
 * @Description: 饼图
-->
<script setup lang="ts">
import { Pie } from '@antv/g2plot'

const init = () => {
  const data = [
    { type: '分类一', value: 27 },
    { type: '分类二', value: 25 },
    { type: '分类三', value: 18 },
    { type: '分类四', value: 15 },
    { type: '分类五', value: 10 },
    { type: '其他', value: 5 },
  ]

  const piePlot = new Pie('pie', {
    appendPadding: 10,
    data,
    angleField: 'value',
    colorField: 'type',
    radius: 0.8,
    interactions: [{ type: 'pie-legend-active' }, { type: 'element-active' }],
  })

  piePlot.render()
}

onMounted(() => {
  init()
})
</script>

<template>
  <div id="pie" style="width: 100%; height: 200px"></div>
</template>

<style scoped></style>
