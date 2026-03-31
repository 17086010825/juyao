<!--
 * @Description: 人员选择器
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-11 09:41:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-11 15:39:16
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
    default: '选择人员',
  },
  // 在职状态 0:查询全部用户, 1:在职, 2:离职
  inOffice: {
    type: [String, Number],
    default: 1,
  },
  // input框长度
  inputWidth: {
    type: String,
    default: '100%',
  },
  // 是否禁用
  disabled: {
    type: Boolean,
    default: false,
  },
  // 是否强制关联
  checkStrictly: {
    type: Boolean,
    default: false,
  },
  // 选择人员时（仅支持单选）,是否需要格式化后的数据（包含小区的详细信息）
  hasFormat: {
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
  // 单选额外暴露小区名称、商区和行政区名称
  if (!props.multiple) {
    emits('update:modelValue', checkedVal)
    // 返回用户明细数据
    if (props.hasFormat) {
      const tree = deepClone(options.value)
      const arr = peopleTreeToArray(tree)
      const result = arr.find((v) => v.id === checkedVal[checkedVal.length - 1])
      emits('format', result)
    }
  } else {
    emits('update:modelValue', checkedVal)
  }
}

// 最后一级如果是部门，禁止选择
const addAttrToNodes = (tree) => {
  tree.forEach((item) => {
    if (item.children?.length === 0 && item.flagDept === 1) {
      item.disabled = true
    }

    if (item.children && item.children.length > 0) {
      addAttrToNodes(item.children)
    }
  })
  return tree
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

// // 清空逻辑
// watch(
//   () => props.modelValue,
//   (nVal, oVal) => {
//     cascaderModel.value = nVal
//     if (oVal?.length > 0 && nVal?.length === 0) {
//       isVisible.value = false
//       nextTick(() => {
//         isVisible.value = true
//       })
//     }
//   },
// )

const initTree = async () => {
  const res: any = await commonApi.commonDeptAndUserTree()
  const list = res.data || []
  const tree = addAttrToNodes(list)
  options.value = tree
  console.log('props.isInitTest::::', props.isInitTest)
  console.log('props.modelValue::::', props.modelValue)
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
    class="people-cascader"
    :class="disabled ? 'disabled-style' : ''"
    :placeholder="props.placeholder"
    :options="options"
    :props="cascaderProps"
    collapse-tags
    collapse-tags-tooltip
    filterable
    :style="{ width: props.inputWidth }"
    @change="handleChecked"
  />
</template>
<style scoped lang="scss">
.disabled-style {
  cursor: not-allowed;
  pointer-events: none;
}
</style>
