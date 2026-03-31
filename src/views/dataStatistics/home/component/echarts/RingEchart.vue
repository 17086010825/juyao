<!--
 * @Description: 饼图-近半年业绩
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-31 11:01:47
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 21:30:00
-->
<script setup lang="ts">
import Up from '@/assets/up.png'
import Descend from '@/assets/descend.png'
import * as echarts from 'echarts'
import 'echarts-liquidfill'
import useDepartment from '@/views/dataStatistics/home/hooks/useDepartment'
const { getNowMonth } = useDepartment()
const props = defineProps({
  info: {
    type: Object,
    default: {},
  },
})
const emit = defineEmits(['monthHandel'])
const month = ref(getNowMonth())
const data = ref([])
const init = () => {
  const myRingChart = echarts.init(document.getElementById('ringEchart'))
  const option = {
    tooltip: {
      trigger: 'item',
      formatter: function (p) {
        console.log('🚀 ~ file: RingEchart.vue:25 ~ init ~ p:', p)
        const icon = p.data.increase ? Up : Descend
        console.log('🚀 ~ file: RingEchart.vue:26 ~ init ~ icon:', icon)
        let returnData = ''
        returnData =
          '<div>' +
          '<div>' +
          p.marker +
          p.name +
          '</div>业绩：' +
          p.data.value +
          "<div style='display:flex'>占比：" +
          p.data.ring +
          "%'" +
          "<div style='margin-left:15px;display:flex;align-items:center'>" +
          "<img style='width:15px;height:15px' src='" +
          icon +
          "'/>" +
          '环比：' +
          p.percent +
          '%</div>'
        ;('</div>')
        ;('</div>')
        return returnData
      },
    },
    color: ['#4F84FF', '#A35AF3', '#FFB614', '#E75858', '#3CBC48', '#06EBFC'],
    series: [
      {
        type: 'pie',
        center: ['50%', '60%'],
        radius: ['40%', '60%'],
        label: {
          formatter: '{b}\n{d} %',
          lineHeight: 18,
        },
        data: data.value || [],
        emphasis: {
          itemStyle: {
            shadowBlur: 10,
            shadowOffsetX: 0,
            shadowColor: 'rgba(0, 0, 0, 0.5)',
          },
        },
      },
    ],
  }
  myRingChart.setOption(option)
  window.addEventListener('resize', () => {
    myRingChart.resize()
  })
  console.log('0000+++++++++++++0000', option.series[0].data)
}
// 月份选择
const monthHandel = () => {
  emit('monthHandel', month.value)
}

watchEffect(() => {
  console.log('0000000000000000', props.info)
  if (props.info) {
    data.value = [
      {
        value: props.info.second?.performance || 0,
        name: '二手交易',
        ring: props.info.second?.ring || 0,
        increase: props.info.second?.increase || 0,
      },
      {
        value: props.info.lease?.performance || 0,
        name: '租赁交易',
        ring: props.info.lease?.ring || 0,
        increase: props.info.lease?.increase || 0,
      },
      {
        value: props.info.news?.performance || 0,
        name: '新房交易',
        ring: props.info.news?.ring || 0,
        increase: props.info.news?.increase || 0,
      },
      {
        value: props.info.finance?.performance || 0,
        name: '金融交易',
        ring: props.info.finance?.ring || 0,
        increase: props.info.finance?.increase || 0,
      },
      {
        value: props.info.noHouse?.performance || 0,
        name: '非房产交易',
        ring: props.info.noHouse?.ring || 0,
        increase: props.info.noHouse?.increase || 0,
      },
    ]
  }
})
onMounted(() => {
  init()
})
</script>

<template>
  <div class="ring-echart">
    <div id="ringEchart" style="width: 100%; height: 400px" />
    <div class="month">
      <el-date-picker
        value-format="YYYY-MM"
        v-model="month"
        type="month"
        @change="monthHandel"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.ring-echart {
  width: 100%;
  position: relative;
  .month {
    position: absolute;
    top: 30px;
    left: 10px;
  }
}
</style>
