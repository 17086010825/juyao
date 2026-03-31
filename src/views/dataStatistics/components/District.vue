<!--
 * @Description: 数据统计-行政区选择器
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-20 13:52:18
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 17:00:51
-->
<script setup lang="ts">
import { getProvinceListById } from '@/api/backmanagement'
const props = defineProps({
  modelValue: Array,
})
const emit = defineEmits(['getArea'])
const state = reactive({
  deptProvince: 1, //吉林省
  deptCity: 2, //长春市
  deptArea: [],
})
const provinceList = ref([])
const cityList = ref([])
const areaList = ref([])
// 获取省
const initProvinceList = async () => {
  const res: any = await getProvinceListById(0)
  provinceList.value = res.data || []
}
// 获取市
const getCityListByProvinceId = async () => {
  const res: any = await getProvinceListById(1)
  cityList.value = res.data || []
}
// 获取区
const getAreaListByCityId = async () => {
  const res: any = await getProvinceListById(2)
  areaList.value = res.data || []
}
// 抛出行政区
watch(
  () => state.deptArea,
  (nVal) => {
    emit('getArea', nVal)
  },
)

// 清空
watch(
  () => props.modelValue,
  (nVal) => {
    state.deptArea = nVal
  },
)

initProvinceList()
getCityListByProvinceId()
getAreaListByCityId()
</script>

<template>
  <div>
    <el-select
      disabled
      v-model="state.deptProvince"
      filterable
      placeholder="省"
      style="width: 100px"
    >
      <el-option
        v-for="item in provinceList"
        :key="item.id"
        :label="item.name"
        :value="item.id"
      />
    </el-select>
    <el-select
      disabled
      v-model="state.deptCity"
      filterable
      placeholder="市"
      style="width: 100px"
    >
      <el-option
        v-for="item in cityList"
        :key="item.id"
        :label="item.name"
        :value="item.id"
      />
    </el-select>
    <el-select
      v-model="state.deptArea"
      filterable
      multiple
      placeholder="区"
      style="width: 100px"
    >
      <el-option
        v-for="item in areaList"
        :key="item.id"
        :label="item.name"
        :value="item.id"
      />
    </el-select>
  </div>
</template>

<style scoped></style>
