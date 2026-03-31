<!--
 * @Description: 区域搜索：行政区-商圈-小区
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 15:44:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-03 10:40:54
-->
<script setup lang="ts">
import type { ShowSearchType } from 'ant-design-vue/es/cascader'
import { Cascader as ACascaded } from 'ant-design-vue'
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
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // TODO:是否在初始化时直接赋值（测试阶段）
  isInitTest: {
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
      emits('format', result, checkedVal)
    }
  } else {
    emits('update:modelValue', checkedVal)
  }
}

const initTree = async () => {
  const res: any = await commonApi.commonAreaTree()
  const list = res.data || []
  options.value = list
  if (props.isInitTest && props.modelValue) {
    cascaderModel.value = props.modelValue
  }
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
    <a-cascaded
      v-model:value="cascaderModel"
      style="width: 100%"
      :multiple="props.multiple"
      :check-strictly="props.checkStrictly"
      :field-names="{ label: 'name', value: 'code', children: 'children' }"
      :show-search="{ filter }"
      max-tag-count="responsive"
      :options="options"
      :disabled="disabled"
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
