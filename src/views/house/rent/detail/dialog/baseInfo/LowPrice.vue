<!--
 * @Description: 租赁房源-查看低价
 * @Date: 2023-01-11 13:20:50
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 13:21:44
 * @FilePath: \juyao-business\src\views\house\rent\detail\dialog\baseInfo\EchartsDialog.vue
-->
<script lang="ts" setup>
import { queryPriceSell } from '@/api/house/rent/detail'
import EchartLine from '@/components/Echarts/EchartLine.vue'
const props = defineProps({
  id: String,
})
const emit = defineEmits(['onCancel'])
const visible = ref(true)
const info = reactive({
  priceSellMin: '',
})
// 查看底价
const getList = async () => {
  const res = await queryPriceSell(props.id, { size: 10 })
  console.log("🚀 ~ file: lowPrice.vue:22 ~ getList ~ res:", res.data)
  info.priceSellMin = `${res.data}万`
}

const onCancel = () => {
  emit('onCancel')
}
getList()
</script>
<template>
  <el-dialog v-model="visible" width="600px" :before-close="onCancel">
    <div class="low-price">
      目前底价：{{ info.priceSellMin }}
    </div>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">关闭</el-button>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
.low-price {
  font-size: 16px;
  font-weight: bold;
}
</style>
