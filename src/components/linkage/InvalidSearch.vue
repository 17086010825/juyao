<!--
 * @Description:无效池级别
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-23 10:21:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-03 20:20:46
-->
<script lang="ts" setup>
import * as commonApi from '@/api/common'
import { objectConvertTree, findTreeNode } from '@/utils/utils'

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
    default: '选择级别',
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
})

const emits = defineEmits(['change', 'update:modelValue', 'ready'])
// 重新渲染级联组件
const isVisible = ref(true)
const cascaderModel = ref([])
const cascaderPanelRef = ref(null)
const options = ref([])
const cascaderProps = {
  multiple: props.multiple,
  checkStrictly: props.checkStrictly,
  label: 'deptName',
  value: 'uuid',
}

/**
 * @description:cascader选中
 * @return {*}
 */
const handleChecked = (checkedVal: []) => {
  const checkedNodes = cascaderPanelRef.value.getCheckedNodes()
  const dataData = (checkedNodes[0] || {}).data || {}
  emits('update:modelValue', checkedVal)
  emits('change', dataData)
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
  }
)

const initTree = async () => {
  const res: any = await commonApi.commonInvalidTree()
  const data = res.data || {}
  const result = objectConvertTree(data)
  options.value = result
  console.log('options.value::::', options.value)
  // FIXME: @zxh 暂时使用前端递归寻找，性能有问题时，在考虑后端检索
  // const arrList = treeToArray(deepClone(tree))
  // const path = getTreeNodePath(tree, 2)
  // console.log('path::::', path)
  emits('ready', options.value)
}

initTree()

defineExpose({
  tree: options,
})
</script>
<template>
  <el-cascader v-if="isVisible" ref="cascaderPanelRef" v-model="cascaderModel" class="invalid-cascader"
    :placeholder="props.placeholder" :options="options" :props="cascaderProps" collapse-tags collapse-tags-tooltip
    :disabled="disabled" filterable :style="{ width: props.inputWidth }" @change="handleChecked" />
</template>
<style scoped lang="scss"></style>
