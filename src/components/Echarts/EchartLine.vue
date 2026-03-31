<!--
 * @Description: echarts组件
 * @Date: 2023-01-11 13:32:41
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-07 16:46:51
 * @FilePath: \juyao-business\src\components\Echarts\EchartLine.vue
-->
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import * as echarts from 'echarts'

const props = defineProps({
  title: {
    // 标题
    type: String,
    default: '',
  },
  legend: {
    // 图例
    type: Array,
    default: () => {
      return []
    },
  },
  xAxis: {
    // x轴
    type: Array,
    default: () => {
      return []
    },
  },
  series: {
    // y轴
    type: Array,
    default: () => {
      return []
    },
  },
  yName: {
    // y轴坐标
    type: String,
    default: '',
  },
})
const main = ref()
const title = ref('')

function init() {
  // 基于准备好的dom，初始化echarts实例
  const myChart = echarts.init(main.value)
  // 指定图表的配置项和数据
  const option = {
    title: {
      text: props.title,
    },
    // 悬停提示
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        type: 'cross',
        crossStyle: {
          color: '#999',
        },
      },
      backgroundColor: 'rgba(0,0,0,0.5)',
      color: '#fff',
      formatter(params) {
        const div =
          `<div style='color:#fff'>变动时间：${params[0].data.time}</div >` +
          `<div style='color:#fff'>变动金额：${params[0].data.price}</div>`
        return div
      },
    },
    legend: {
      data: props.legend,
    },
    xAxis: {
      data: props.xAxis,
      axisLabel: {
        interval: 0,
        rotate: 40,
      },
    },
    yAxis: {
      type: 'value',
      name: props.yName,
    },
    series: {
      data: props.series,
      type: 'line',
    },
    // 设置标题与容器距离
    grid: {
      top: 80,
      containLabel: true,
    },
  }
  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option)
}

onMounted(() => {
  setTimeout(() => {
    init()
  }, 300)
})
</script>

<template>
  <div ref="main" style="width: 600px; height: 400px" />
</template>

<style scoped></style>
