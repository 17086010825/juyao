<!--
 * @Description: 部门选择器
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-11 09:41:38
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 14:55:37
-->
<script lang="ts" setup>
import * as commonApi from '@/api/common'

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
})

const emits = defineEmits(['change', 'update:modelValue', 'ready'])
// 重新渲染级联组件
const isVisible = ref(true)
const cascaderModel = ref([])
const cascaderPanelRef = ref(null)
const options = ref([])
const cascaderProps = {
  multiple: props.multiple,
  label: 'deptName',
  value: 'id',
}

/**
 * @description:cascader选中
 * @return {*}
 */
const handleChecked = (checkedVal: []) => {
  emits('update:modelValue', checkedVal)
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
  emits('ready')
}

initTree()

defineExpose({
  tree: options,
})
</script>
<template>
  <a-cascader
    v-model:value="cascaderModel"
    style="width: 100%"
    :multiple="props.multiple"
    :options="options"
    placeholder="Please select"
    max-tag-count="responsive"
    :field-names="{ label: 'deptName', value: 'id', children: 'children' }"
    @change="handleChecked"
  />
</template>
<style scoped lang="scss"></style>
