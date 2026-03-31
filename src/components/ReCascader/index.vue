<!--
 * @Description: 行政区-商圈-小区三级级联
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 08:23:56
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-09-22 10:24:37
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import { commonAreaTree } from '@/api/common'

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  multiple: {
    type: Boolean,
    default: false,
  },
})

const emit = defineEmits(['update:modelValue'])

const state = reactive({
  checked: props.modelValue,
  cascaderOptions: [],
})

const cascaderProps = {
  expandTrigger: 'click',
  multiple: props.multiple,
}

const handleChange = (arr: any) => {
  // let result = []
  // if (props.multiple) {
  //   result = arr.map((v) => ({ region: v[0], area: v[1], village: v[2] }))
  // } else {
  //   result = [{ region: arr[0], area: arr[1], village: arr[2] }]
  // }
  console.log(arr)
  emit('update:modelValue', arr)
}
function change(arr: any[]) {
  if (!arr?.length) {
    return []
  }
  return arr.map((e) => ({
    ...e,
    label: e.name,
    value: e.code,
    children: change(e.children),
  }))
}

const initCascaderOptions = async () => {
  const res = await commonAreaTree()
  state.cascaderOptions = change(res.data)
}
initCascaderOptions()
</script>

<template>
  <div v-loading="loading" class="re-cascader-container">
    <el-cascader ref="cascaderRef" v-model="state.checked" :options="state.cascaderOptions" :props="cascaderProps"
      clearable filterable placeholder="选择行政区、商圈、小区" @change="handleChange" style="width: 100%;" />
  </div>
</template>

<style lang="scss" scoped>
.re-cascader-container {}
</style>
