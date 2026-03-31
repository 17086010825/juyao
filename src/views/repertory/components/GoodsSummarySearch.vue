<!--
 * @Description: 物料收发汇总表SearchBar
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-10-31 08:32:48
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 13:36:23
-->
<template>
  <div>
    <QueryBox
      class="search-form"
      :has-more="false"
      :empty="true"
      @search="onSearch"
      @reset="onReset"
    >
      <template #show>
        <QueryItem label="期间" width-percent="30%">
          <el-select v-model="data.search.duration">
            <el-option
              v-for="item in props.durationList.details"
              :key="item.duration"
              :label="item.startDate + '-' + item.endDate"
              :value="item.duration"
            />
          </el-select>
        </QueryItem>
        <QueryItem label="物料代码" width-percent="25%">
          <el-input v-model="search.goodsCode" placeholder="请输入物料代码" />
        </QueryItem>
        <QueryItem label="仓库编码" width-percent="25%">
          <HouseSelect v-model="search.houseCode" style="width: 100%" />
        </QueryItem>
      </template>
    </QueryBox>
  </div>
</template>

<script setup lang="ts">
import HouseSelect from './HouseSelect.vue'
import { generateDuration } from '@/views/repertory/hooks'

const props = defineProps({
  value: {
    type: Object,
    default: () => ({}),
  },
  durationList: {
    type: Array,
    default: () => [],
  },
  total: {
    type: Number,
    default: 0,
  },
})

const emit = defineEmits(['search', 'reset'])

const data = reactive({
  search: {},
  accountingOptions: generateDuration(),
  searchForm: {
    durationBegin: [],
    durationEnd: [],
    deptIdList: [],
  },
})
const { search } = toRefs(data)
watch(
  () => props.value,
  (val) => {
    data.search = val
  },
  {
    deep: true,
    immediate: true,
  },
)

watch(
  () => data.searchForm.deptIdList,
  (val = []) => {
    data.search.deptId = val[val.length - 1]
  },
)

watch(
  () => data.searchForm.durationBegin,
  (val = []) => {
    if (val.length > 0) {
      data.search.startYear = val[0]
      data.search.startDuration = val[1]
    }
  },
)

watch(
  () => data.searchForm.durationEnd,
  (val = []) => {
    if (val.length > 0) {
      data.search.endYear = val[0]
      data.search.endDuration = val[1]
    }
  },
)

function onSearch() {
  data.search.current = 1
  emit('search')
}

function onReset() {
  data.searchForm = {
    durationBegin: [],
    durationEnd: [],
    deptIdList: [],
  }
  emit('reset')
}
</script>

<style lang="scss" scoped>
.title {
  font-size: 14px;
}
.page-button {
  padding: 0 10px;
}
</style>
