<!--
 * @Description: 查看低价
 * @Date: 2023-01-11 13:20:50
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-07 16:45:28
 * @FilePath: \juyao-business\src\views\house\second\detail\dialog\baseInfo\EchartsDialog.vue
-->
<script lang="ts" setup>
import { queryPriceSell } from '@/api/house/second/detail'
import EchartLine from '@/components/Echarts/EchartLine.vue'
const props = defineProps({
  id: String,
})
const emit = defineEmits(['onCancel'])
const visible = ref(true)
const info = reactive({
  title: '目前底价：',
  priceSellMin: '',
  xAxis: [],//时间轴
  series: [],//echart数组
})
// 查看底价
const getList = async () => {
  const res = await queryPriceSell(props.id, { size: 10 })
  info.priceSellMin = `${res.data.priceSellMin}万`
  info.series = res.data.variationlList
  // series数组对象三个字段value,time,price
  info.series.forEach(i => {
    i.value = i.variableBasePrice
    i.time = i.bargainDate
    i.price = i.bargainPrice
    info.xAxis.push(i.time)
  })
}

const onCancel = () => {
  emit('onCancel')
}
getList()
</script>
<template>
  <el-dialog v-model="visible" width="600px" :before-close="onCancel">
    <EchartLine :title="info.title + info.priceSellMin" :x-axis="info.xAxis" :series="info.series" y-name="万" />
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
