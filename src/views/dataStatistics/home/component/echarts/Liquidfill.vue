<!--
 * @Description: 水波图-客源去化率
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-31 11:01:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 14:14:48
-->
<script setup lang="ts">
import * as echarts from 'echarts'
import 'echarts-liquidfill'
defineProps({
  customerNumber: Number, //客源总量
})
const initChart = () => {
  let myLiuqiud = echarts.init(document.getElementById('liquidfill'))
  var value = 0.54
  let option = {
    title: {
      text: value + '%',
      textStyle: {
        color: '#1F2329',
        fontWeight: 'bold',
        fontSize: 16,
      },
      x: 'center',
      y: '48%',
    },
    series: [
      {
        type: 'liquidFill', //配置echarts图类型
        radius: '60%',
        center: ['50%', '57%'],
        itemStyle: {
          opacity: 0.9, // 波浪的透明度
          shadowBlur: 0, // 波浪的阴影范围 设置为0不会出现底色为灰色的情况
        },
        //  shape: 'roundRect',// 设置水球图类型（矩形[rect]，菱形[diamond]，三角形[triangle]，水滴状[pin],箭头[arrow]...） 默认为圆形
        data: [0.5, 0.5], //设置波浪的值
        //waveAnimation:false, //静止的波浪
        backgroundStyle: {
          // 内边框样式
          borderWidth: 2,
          borderColor: 'rgb(226 235 255)',
          color: 'transparent', //水球图内部背景色
        },
        outline: {
          // 外边框样式
          borderDistance: 10,
          itemStyle: {
            borderWidth: 4,
            borderColor: '#7ea4ff',
          },
        },
        color: [
          //波浪颜色
          {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 1,
                color: '#bcd9ff', //下
              },
              {
                offset: 0,
                color: '#7aa4ff',
              },
            ],
            globalCoord: false,
          },
          {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              {
                offset: 1,
                color: '#bcd9ff', //下
              },
              {
                offset: 0,
                color: '#0aa9ff',
              },
            ],

            globalCoord: false,
          },
        ],
        label: {
          normal: {
            formatter: '',
          },
        },
      },
    ],
  }
  myLiuqiud.setOption(option)
  window.addEventListener('resize', () => {
    myLiuqiud.resize()
  })
}
onMounted(() => {
  initChart()
})
</script>

<template>
  <div class="liquidfill-box">
    <div class="title">
      客源去化率
      <el-popover
        placement="top-start"
        content="当前月份内成交的客源数量（二手房、新房、租赁、金融）/ 当前客源总量 * 100%"
        :width="200"
        trigger="hover"
      >
        <template #reference>
          <IconifyIconOffline icon="question-filled" class="icon" />
        </template>
      </el-popover>
    </div>
    <div class="number">
      当前客源总量：<span>{{ customerNumber }}</span
      >人
    </div>
    <div id="liquidfill" style="width: 100%; height: 400px"></div>
  </div>
</template>

<style lang="scss" scoped>
.liquidfill-box {
  padding: 20px;
  position: relative;
  .title {
    color: #1f2329;
    font-size: 16px;
    font-weight: bold;
    display: flex;
    align-items: center;
    position: absolute;
    top: 0;
    .icon {
      margin-left: 9px;
      cursor: pointer;
      color: #f39700;
      z-index: 99;
    }
  }
  .number {
    position: absolute;
    right: 0;
    color: #8f8f8f;
    span {
      color: #85888c;
    }
  }
  #liquidfill {
    position: absolute;
    top: 0;
  }
}
</style>
