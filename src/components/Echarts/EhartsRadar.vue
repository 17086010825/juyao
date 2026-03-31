<!--
 * @Description: 雷达图
 * @Date: 2023-01-12 13:51:10
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-03 16:01:18
 * @FilePath: \juyao-business\src\components\Echarts\EhartsRadar.vue
-->
<script lang="ts" setup>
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
  indicator: {
    //最大值设置
    type: Array,
    default: () => {
      return []
    },
  },
  echartName: String, //雷达图名称
  valueList: {
    type: Array,
    default: () => {
      return []
    },
  },
})
const main = ref()
function init() {
  // 基于准备好的dom，初始化echarts实例
  const myChart = echarts.init(main.value)
  // 指定图表的配置项和数据
  const option = {
    title: {
      text: props.title,
    },
    legend: props.legend,
    radar: {
      indicator: props.indicator,
    },
    series: [
      {
        name: 'Budget vs spending',
        type: 'radar',
        symbol: 'circle',
        data: [{ name: props.echartName, value: props.valueList }],
        itemStyle: {
          normal: {
            borderWidth: 0,
            color: '#3370FF',
          },
        },
        label: {
          normal: {
            show: true,
            // color: '#3370FF',
            fontSize: '18',
            formatter(params) {
              return params.value
            },
          },
        },
      },
    ],
  }
  // 使用刚指定的配置项和数据显示图表。
  myChart.setOption(option)
}
// onMounted(() => {
//   init()
// })
onBeforeUpdate(() => {
  init()
})
</script>
<template>
  <div ref="main" style="width: 550px; height: 300px" />
</template>
