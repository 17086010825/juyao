<!--
 * @Description: 数据统计-日期选择器
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-20 11:17:53
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 14:42:39
-->
<script setup lang="ts">
import useEnum from '@/hook/useEnum'
const { initEnum, enumMap } = useEnum()
initEnum()
const emit = defineEmits(['getDateList'])
const props = defineProps({
  list: {
    type: Array,
    default: [],
  },
})
const state = reactive({
  dateType: 0,
  dayList: [],
  monthList: [],
  year: '',
  dateList: [], //抛出参数
})
// 禁用日期
const disabledDate = (time) => {
  return time.getTime() > Date.now() - 8.64e7
}

// 清空
watch(
  () => props.list,
  (nVal) => {
    state.dateList = nVal
  },
)
// 抛出数组
watch(
  () => [state.dayList, state.monthList, state.year],
  (nVal) => {
    if (state.dateType === 0) {
      state.dateList = nVal[0]
    }
    if (state.dateType === 1) {
      state.dateList = nVal[1]
    }
    if (state.dateType === 2) {
      state.dateList = [nVal[2]]
    }
    emit('getDateList', state.dateList, state.dateType)
  },
)
// 清空
watch(
  () => props.list,
  (nVal) => {
    if (!nVal.length) {
      state.dateType = 0
      state.dayList = []
      state.dateList = []
      state.monthList = []
      state.year = ''
    }
  },
)
</script>

<template>
  <div class="date-components">
    <div class="date-box">
      <el-select
        style="width: 100px"
        v-model="state.dateType"
        placeholder="请选择"
      >
        <el-option
          v-for="item in enumMap['StatisticDateTypeEnum']"
          :key="item.code"
          :label="item.label"
          :value="item.code"
        />
      </el-select>
    </div>
    <el-date-picker
      v-if="state.dateType === 0"
      v-model="state.dayList"
      type="daterange"
      value-format="YYYY-MM-DD"
      range-separator="至"
      start-placeholder="开始日期"
      end-placeholder="结束日期"
      :disabled-date="disabledDate"
    />
    <el-date-picker
      v-if="state.dateType === 1"
      v-model="state.monthList"
      type="monthrange"
      value-format="YYYY-MM"
      range-separator="至"
      start-placeholder="开始月份"
      end-placeholder="结束月份"
      :disabled-date="disabledDate"
    />
    <el-date-picker
      v-if="state.dateType === 2"
      style="width: 100px"
      v-model="state.year"
      type="year"
      value-format="YYYY"
      placeholder="开始年份"
      :disabled-date="disabledDate"
    />
  </div>
</template>

<style scoped lang="scss">
.date-components {
  display: flex;
}
</style>
