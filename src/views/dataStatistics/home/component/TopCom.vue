<!--
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-30 18:14:23
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 20:54:58
-->
<script setup lang="ts">
import { deptHomeTop } from '@/api/dataStatistics'
import TopCard from '@/views/dataStatistics/home/component/TopCard.vue'
import useDepartment from '@/views/dataStatistics/home/hooks/useDepartment'
const { getNowMonth } = useDepartment()
defineProps({
  type: String, //头部类型
})
const emit = defineEmits(['getDeptId'])
const state = reactive({
  selectData: {},
  deptId: [],
  date: getNowMonth(),
})
const getList = async (id) => {
  const res = await deptHomeTop(id)
  state.selectData = res.data || {}
}
watch(
  () => state.deptId,
  (nVal) => {
    const id = nVal[nVal.length - 1]
    getList('1610520221775368193')
    emit('getDeptId', '1610520221775368193')
  },
)
</script>

<template>
  <div class="top-com">
    <div class="top">
      <DeptSearch
        ref="deptSearchRef"
        v-model="state.deptId"
        style="width: 300px"
      />
      <span class="explain">{{ state.date }} 月数据统计</span>
    </div>

    <div class="bottom" v-if="type === 'dept'">
      <TopCard :info="state.selectData.allPerformance" text="本月总业绩" />
      <TopCard :info="state.selectData.companyRanking" text="公司排名" />
      <TopCard :info="state.selectData.housingAddCount" text="新增房源量" />
      <TopCard :info="state.selectData.guestAddCount" text="新增客源数量" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.explain {
  margin-left: 10px;
  color: #252525;
}
.bottom {
  margin-top: 20px;
  display: flex;
  justify-content: space-between;
}
</style>
