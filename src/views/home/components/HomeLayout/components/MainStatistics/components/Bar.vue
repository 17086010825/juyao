<!--
 * @Author: bowen
 * @Date: 2023-04-20 10:22:24
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 14:18:15
 * @Description: 条形图
-->
<script setup lang="ts">
import { Bar } from '@antv/g2plot'

const init = () => {
  const data = [
    { year: '1951 年', value: 38 },
    { year: '1952 年', value: 52 },
    { year: '1956 年', value: 61 },
    { year: '1957 年', value: 145 },
    { year: '1958 年', value: 48 },
  ]

  const bar = new Bar('bar', {
    data,
    xField: 'value',
    yField: 'year',
    seriesField: 'year',
  })

  bar.render()
}

onMounted(() => {
  init()
})
</script>

<template>
  <div id="bar" style="width: 100%; height: 180px"></div>
</template>

<style scoped></style>
