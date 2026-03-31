<!--
 * @Author: 查询商圈
 * @Date: 2023-01-15 14:40:31
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-09 08:44:41
 * @Description: 行政区及商圈
-->
<script setup lang="ts">
import { getRegionList } from '@/api/common'
const props = defineProps({
  modelValue: {
    type: Array,
    default() {
      return []
    },
  },
  multiple: Boolean,
})
const emits = defineEmits(['change', 'changeWithName'])
const value = ref([])
const options = ref([])
const cascaderProps = {
  multiple: props.multiple,
  label: 'name',
  value: 'code',
}

getRegionList().then((res) => {
  options.value = res.data || []
})

const handleChange = (e) => {
  emits('change', e)
  const value = []
  if (e.length) {
    options.value.forEach((i) => {
      if (i.code === e[0]) {
        value.push(i.name)
        if (e.length === 2) {
          i.children.forEach((element) => {
            if (element.code === e[1]) {
              value.push(element.name)
            }
          })
        }
      }
    })
  }

  emits('changeWithName', value)
}

watch(
  () => props.modelValue,
  () => {
    value.value = props.modelValue
  }
)
</script>

<template>
  <el-cascader
    v-model="value"
    placeholder="请选择"
    :props="cascaderProps"
    :options="options"
    collapse-tags
    collapse-tags-tooltip
    clearable
    @change="handleChange"
  />
</template>

<style lang="scss" scoped></style>
