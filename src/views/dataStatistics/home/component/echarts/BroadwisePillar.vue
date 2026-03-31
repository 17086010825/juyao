<!--
 * @Description: 横向柱状堆叠图-排名
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-31 11:01:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-10 08:55:23
-->
<script setup lang="ts">
import * as echarts from 'echarts'
const props = defineProps({
  title: String, //标题
  idName: String, //id名称
  showButton: {
    // 是否有查看排行榜按钮
    type: Boolean,
    default: true,
  },
})
const emit = defineEmits(['handelRank'])
const init = () => {
  // 初始化echart宽度
  document.getElementById(props.idName).style.width =
    document.querySelector('.broadwise-pillar').offsetWidth + 'px'
  const broadwisePillar = echarts.init(document.getElementById(props.idName))
  const option = {
    title: {
      text: props.title,
      textStyle: {
        color: '#1F2329',
        fontWeight: 'bold',
        fontSize: 16,
      },
    },
    tooltip: {
      trigger: 'axis',
      axisPointer: {
        // Use axis to trigger tooltip
        type: 'shadow', // 'shadow' as default; can also be 'line' or 'shadow'
      },
    },
    width: '100%',
    color: ['#289EFF', '#88CF39', '#25CBA4', '#FFCC41'],
    legend: {
      icon: 'circle',
      itemHeight: 8, // 图例icon高度
      itemWidth: 8,
      left: '40%',
      top: 30,
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '30px',
      containLabel: true,
    },
    xAxis: {
      type: 'value',
    },
    yAxis: {
      type: 'category',
      data: [
        '绿地城D店',
        '绿地城A店',
        '吉盛花园A店',
        '东盛大街',
        '吉盛花园A店',
      ],
    },
    series: [
      {
        name: '二手交易',
        type: 'bar',
        stack: 'total',
        label: {
          show: true,
        },
        emphasis: {
          focus: 'series',
        },
        data: [320, 302, 301, 334, 390, 330, 320],
      },
      {
        name: '租赁交易',
        type: 'bar',
        stack: 'total',
        label: {
          show: true,
        },
        emphasis: {
          focus: 'series',
        },
        data: [120, 132, 101, 134, 90, 230, 210],
      },
      {
        name: '新房交易',
        type: 'bar',
        stack: 'total',
        label: {
          show: true,
        },
        emphasis: {
          focus: 'series',
        },
        data: [220, 182, 191, 234, 290, 330, 310],
      },
      {
        name: '其他交易',
        type: 'bar',
        stack: 'total',
        label: {
          show: true,
        },
        emphasis: {
          focus: 'series',
        },
        barWidth: '40px',
        data: [150, 212, 201, 154, 190, 330, 410],
      },
    ],
  }
  broadwisePillar.setOption(option)
  window.addEventListener('resize', () => {
    broadwisePillar.resize()
  })
}
onMounted(() => {
  init()
})
</script>

<template>
  <div class="broadwise-pillar">
    <el-button
      v-if="showButton"
      link
      type="primary"
      class="to-detail"
      @click="emit('handelRank')"
      >查看完整排行榜 ></el-button
    >
    <div class="echart" :id="idName" style="width: 100%; height: 500px"></div>
  </div>
</template>
<style lang="scss" scoped>
.broadwise-pillar {
  position: relative;
  .to-detail {
    position: absolute;
    right: 0;
    cursor: pointer;
    z-index: 99;
  }
}
</style>
