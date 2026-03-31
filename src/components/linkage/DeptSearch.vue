<!--
 * @Description: 部门选择器
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-11 09:41:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-11 16:18:21
-->
<script lang="ts" setup>
import * as commonApi from '@/api/common'
import { peopleTreeToArray } from '@/utils/utils'
import { deepClone } from '@/utils/common'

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
    default: '选择部门',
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
  // 是否禁用选择
  disabled: {
    type: Boolean,
    default: false,
  },
  // 选择部门时（仅支持单选）,是否需要格式化后的数据
  hasFormat: {
    type: Boolean,
    default: false,
  },
})

const emits = defineEmits([
  'change',
  'update:modelValue',
  'ready',
  'format',
  'changeReturnItem',
])
// 重新渲染级联组件
const isVisible = ref(true)
const cascaderModel = ref([])
const cascaderPanelRef = ref(null)
const options = ref([])
const cascaderProps = {
  multiple: props.multiple,
  checkStrictly: props.checkStrictly,
  label: 'deptName',
  value: 'id',
}

/**
 * @description:cascader选中
 * @return {*}
 */
const handleChecked = (checkedVal: []) => {
  // 单选额外暴露部门信息
  if (!props.multiple) {
    emits('update:modelValue', checkedVal)
    // 返回部门明细数据
    if (props.hasFormat) {
      const tree = deepClone(options.value)
      const arr = peopleTreeToArray(tree)
      const result = arr.find((v) => v.id === checkedVal[checkedVal.length - 1])
      emits('format', result)
    }
  } else {
    emits('update:modelValue', checkedVal)
    emits('change', checkedVal)
  }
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
  {
    immediate: true,
  },
)

const initTree = async () => {
  const res: any = await commonApi.commonDeptTree()
  const list = res.data || []
  options.value = res.data || []
  emits('ready', options.value)
}

initTree()

defineExpose({
  tree: options,
})
</script>
<template>
  <el-cascader
    v-if="isVisible"
    ref="cascaderPanelRef"
    v-model="cascaderModel"
    class="dept-cascader"
    :placeholder="props.placeholder"
    :options="options"
    :props="cascaderProps"
    collapse-tags
    collapse-tags-tooltip
    :disabled="disabled"
    filterable
    :style="{ width: props.inputWidth }"
    @change="handleChecked"
  />
</template>
<style scoped lang="scss"></style>
