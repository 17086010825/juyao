<!-- 新房成交排行榜 -->
<script setup lang="ts">
import * as echarts from 'echarts'
const props = defineProps({
  idName: String, //id名字
  showButton: {
    // 是否展示按钮
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits(['handelRank'])

const init = () => {
  // 初始化echart宽度
  document.getElementById(props.idName).style.width =
    document.querySelector('.pillar-box').offsetWidth + 'px'

  const myChart = echarts.init(document.getElementById(props.idName))
  var colors = ['#73C0DE', '#EE6666', '#FAC858', '#91CC75']
  const option = {
    title: {
      text: '新房成交排行榜',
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
    legend: {
      show: false,
    },
    grid: {
      containLabel: false,
      backgroundColor: '#51B0FE',
    },
    xAxis: {
      type: 'value',
      name: '/万',
    },
    yAxis: {
      type: 'category',
      data: ['Brazil', 'Indonesia', 'USA', 'India', 'China', 'World'],
    },
    series: [
      {
        name: '万',
        type: 'bar',

        data: [0, 20, 40, 60, 80, 100, 120],
        itemStyle: {
          // color: "#EE6666" // 这是设置所有柱子为同一个颜色
          // 柱子的颜色设置不同颜色
          color: '#51B0FE',
        },
        label: {
          normal: {
            show: true,
            position: 'right',
            textStyle: {
              //柱状体显示字体设置
              color: '#8d8d8d', //颜色,//不设置默认为当前该柱体颜色
              fontWeight: 400, //粗细
            },
            formatter: '{c} 万', //c后面加单位
          },
        },
      },
    ],
  }
  myChart.setOption(option)

  window.addEventListener('resize', () => {
    myChart.resize()
  })
}
onMounted(() => {
  init()
})
</script>

<template>
  <div class="pillar-box">
    <el-button
      v-if="showButton"
      link
      type="primary"
      class="to-detail"
      @click="emit('handelRank')"
      >查看完整排行榜 ></el-button
    >
    <div
      class="pillar"
      v-if="idName"
      :id="idName"
      style="height: 400px; width: 100%"
    />
  </div>
</template>

<style lang="scss" scoped>
.pillar-box {
  position: relative;
  .to-detail {
    position: absolute;
    right: 0;
    cursor: pointer;
    z-index: 99;
  }
  .pillar {
    div {
      width: 100%;
    }
  }
}
</style>
