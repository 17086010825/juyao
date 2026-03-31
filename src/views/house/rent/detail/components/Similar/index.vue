<!--
 * @Description: 相似房源
 * @Date: 2023-01-18 09:22:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-09 15:21:51
 * @FilePath: \juyao-business\src\views\house\rent\detail\components\Similar\index.vue
-->
<script lang="ts" setup>
import { querySimilarityHouse } from '@/api/house/rent/detail'
import Card from './Card.vue'
const props = defineProps({
  id: String, //房源id
})
const data = ref([])
const total = ref(0)
const page = ref({
  current: 1,
  size: 10,
  leaseId: props.id,
})

// 获取相似房源列表
const getList = async () => {
  const res = await querySimilarityHouse(page.value)
  data.value = res.data || []
  total.value = res.total
}
// 分页
const handleCurrentChange = (current) => {
  page.value.current = current
  getList()
}

getList()
</script>
<template>
  <div class="card-list">
    <!-- TODO:点击进入房源详情 -->
    <Card v-for="(item, index) in data" :key="index" :info="item" />
    <div v-if="data.length" class="page">
      <el-pagination
        v-model:current-page="page.current"
        :page-size="10"
        layout="total, prev, pager, next"
        :total="total"
        @current-change="handleCurrentChange"
      />
    </div>
  </div>
</template>
<style lang="scss" scoped>
.card-list {
  display: flex;
  flex-wrap: wrap;

  .page {
    position: absolute;
    bottom: 30px;
    right: 10px;
    display: flex;
    justify-content: flex-end;
    width: 100%;
  }
}
</style>
