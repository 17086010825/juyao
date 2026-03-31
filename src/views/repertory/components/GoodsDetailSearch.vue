<!--
 * @Description: 物料收发明细检索
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-09-27 14:01:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-12-03 09:33:28
-->
<template>
  <div>
    <QueryBox class="search-form" :has-more="false" @search="onSearch" @reset="onReset">
      <template #show>
        <QueryItem label="会计期间">
          <div class="hz-flex-row-start">
            <el-cascader
              v-model="searchForm.durationBegin"
              :options="accountingOptions"
              :props="{ expandTrigger: 'hover' }"
            />
          </div>
        </QueryItem>
      </template>
    </QueryBox>
  </div>
</template>

<script setup lang="ts">
import { generateDuration } from '@/views/repertory/hooks'
const props = defineProps({
  value: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['search', 'reset'])

const data = reactive({
  clearFlag: false,
  search: {},
  searchForm: {
    durationBegin: [],
  },
  accountingOptions: generateDuration(),
})
const { clearFlag, search, searchForm, accountingOptions } = toRefs(data)

watch(
  () => props.value,
  (val) => {
    data.search = val
    if (val && val.term) {
      const year = val.year
      const duration = +val.term.split('-')[1]
      data.searchForm.durationBegin = [year, duration]
    }
  },
  {
    deep: true,
    immediate: true,
  }
)

watch(
  () => data.searchForm.durationBegin,
  (val = []) => {
    if (val.length > 0) {
      const duration = val[1] < 10 ? `0${val[1]}` : val[1]
      data.search.term = `${val[0]}-${duration}`
      data.search.year = Number(val[0])
    }
  }
)

function onSearch() {
  data.search.current = 1
  emit('search')
}

function onReset() {
  data.clearFlag = true
  nextTick(() => {
    data.clearFlag = false
  })
  data.searchForm = {
    durationBegin: [],
  }
  emit('reset')
}
</script>
