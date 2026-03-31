<!--
 * @Path src\components\EditDialog\BillsConfig.vue
 * @Description 编辑弹窗 新增/修改/回显
 * @verson: 1.0
 * @Author: wudongyu
 * @LastDate: 2022-12-06  14:41
 * @LastEditors: dongyu.wu
 * @Date:  2022-12-06  14:41
-->

<template>
  <el-dialog :width="width" :model-value="visible" :title="title" :before-close="onClose">
    <slot />
    <footer v-if="hasFooter" class="flex justify-end">
      <el-button type="" @click="onClose">取 消</el-button>
      <el-button type="primary" @click="onConfirm">{{ props.confirmText }}</el-button>
    </footer>
  </el-dialog>
</template>

<script lang="ts" setup>
type EditType = 'add' | 'edit' | 'see'
const props = defineProps({
  confirmText: {
    type: String as PropType<string>,
    default: '确定',
  },
  width: {
    type: (String || Number) as PropType<string | number>,
    default: '700px',
  },
  type: {
    type: String as PropType<EditType>,
    default: 'add',
  },
  title: {
    type: String as PropType<string>,
  },
  hasFooter: {
    type: Boolean as PropType<boolean>,
    default: true,
  },
  visible: {
    type: Boolean as PropType<boolean>,
    default: false,
  },
})
const emits = defineEmits(['close', 'confirm', 'update:visible'])

const visible = ref(false)

const onClose = () => {
  emits('update:visible')
  emits('close', props.type)
}
const onConfirm = () => {
  emits('confirm', props.type)
}

watchEffect(() => {
  visible.value = props.visible
})
</script>

<style lang="scss" scoped></style>
