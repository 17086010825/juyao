<!--
 * @Description: 区域搜索：行政区-商圈-小区(拥有数据权限，一般用于房源新增等)
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-09 19:59:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 08:50:13
-->
<script setup lang="ts">
import type { ShowSearchType } from 'ant-design-vue/es/cascader'
import * as commonApi from '@/api/common'
import { areaTreeToArray } from '@/utils/utils'

const props = defineProps({
  modelValue: {
    type: Array,
    default: () => [],
  },
  // 是否多选
  multiple: {
    type: Boolean,
    default: false,
  },
  // 提示信息
  placeholder: {
    type: String,
    default: '选择区域',
  },
  // input框长度
  inputWidth: {
    type: String,
    default: '100%',
  },
  // 是否强制关联
  checkStrictly: {
    type: Boolean,
    default: false,
  },
  // 选择小区时（仅支持单选）,是否需要格式化后的数据（包含小区的详细信息）
  hasFormat: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits(['ready', 'change', 'update:modelValue', 'format'])
// 重新渲染级联组件
const isVisible = ref(true)
const cascaderModel = ref([])
const options = ref([])
const cascaderProps = {
  multiple: props.multiple,
  checkStrictly: props.checkStrictly,
}

// 清空逻辑
watch(
  () => props.modelValue,
  (nVal, oVal) => {
    cascaderModel.value = nVal
    if (oVal?.length > 0 && nVal?.length === 0) {
      isVisible.value = false
      nextTick(() => {
        isVisible.value = true
      })
    }
  },
)

const filter: ShowSearchType['filter'] = (inputValue, path) => {
  return path.some((option) =>
    option.name.toLowerCase().includes(inputValue.toLowerCase()),
  )
}

/**
 * @description:cascader选中
 * @return {*}
 */
const handleChange = (checkedVal: []) => {
  // 单选额外暴露小区名称、商区和行政区名称
  if (!props.multiple) {
    emits('update:modelValue', checkedVal)

    // 需要返回小区明细数据
    if (props.hasFormat) {
      const arr = areaTreeToArray(options.value)
      const result = arr.find(
        (v) => v.villageCode === checkedVal[checkedVal.length - 1],
      )
      emits('format', result)
    }
  } else {
    emits('update:modelValue', checkedVal)
  }
}

const initTree = async () => {
  const res: any = await commonApi.commonAreaAuthTree()
  const list = res.data || []
  options.value = list
  emits('ready', options.value)
}

initTree()

defineExpose({
  tree: options,
})
</script>

<template>
  <!-- :style="{ width: props.inputWidth + 'px' }" -->
  <div class="ant-design-cascader">
    <a-cascader
      v-model:value="cascaderModel"
      style="width: 100%"
      :multiple="props.multiple"
      :check-strictly="props.checkStrictly"
      :field-names="{ label: 'name', value: 'code', children: 'children' }"
      :show-search="{ filter }"
      max-tag-count="responsive"
      :options="options"
      :placeholder="props.placeholder"
      @change="handleChange"
    />
  </div>
</template>

<style lang="scss" scoped>
.ant-design-cascader {
  width: 100%;
}
</style>
