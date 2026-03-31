<!--
 * @Description: 堆叠柱折线图-近半年业绩
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 19:31:44
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 20:12:03
-->
<script setup lang="ts">
import * as echarts from 'echarts'
const props = defineProps({
  info: {
    type: Object,
    default: {},
  },
})
const init = () => {
  console.log('+++++++++++++++++++++++', props.info)
  const myChart = echarts.init(document.getElementById('main'))
  const option = {
    title: {
      text: '近半年业绩',
      top: '20px',
      left: '20px',
      textStyle: {
        color: '#1F2329',
        fontWeight: 'bold',
        fontSize: 16,
      },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'shadow',
      },
    },
    color: ['#4F84FF', '#A35AF3', '#FFB614', '#E75858', '#3CBC48', '#515459'],

    legend: {
      data: [
        '二手交易',
        '租赁交易',
        '新房交易',
        '金融交易',
        '非房产交易',
        '限时闪卖交易',
        '总数',
      ],
      icon: 'circle',
      itemHeight: 8, // 图例icon高度
      itemWidth: 8,
      itemGap: 10,
      left: '40%',
      top: 20,
    },
    grid: {
      top: '30%',
      bottom: 0,
      containLabel: true,
    },
    xAxis: [
      {
        type: 'category',
        data: props.info.monthList,
        axisLabel: {
          interval: 0,
          rotate: 40,
        },
      },
    ],
    yAxis: [{}],
    series: [
      {
        name: '二手交易',
        type: 'bar',
        data: props.info.second,
        stack: 'total',
        labelLine: { show: false },
      },
      {
        name: '租赁交易',
        type: 'bar',
        data: props.info.lease,
        stack: 'total',
      },
      {
        name: '新房交易',
        type: 'bar',
        data: props.info.news,
        stack: 'total',
      },
      {
        name: '金融交易',
        type: 'bar',
        data: props.info.finance,
        stack: 'total',
      },
      {
        name: '非房产交易',
        type: 'bar',
        data: props.info.noHouse,
        stack: 'total',
      },
      {
        name: '总数',
        type: 'line',
        data: props.info.total,
        yAxisIndex: 0,
      },
    ],
  }
  myChart.setOption(option)
  window.addEventListener('resize', () => {
    myChart.resize()
  })
}
watch(
  () => props.info,
  (nVal) => {
    init()
  },
)
onMounted(() => {
  init()
})
</script>

<template>
  <div id="main" style="width: 100%; height: 400px"></div>
</template>

<style scoped></style>
