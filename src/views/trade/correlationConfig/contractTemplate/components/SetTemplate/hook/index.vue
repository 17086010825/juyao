<!--
 * @Description: 模板配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-01-30 09:51:35
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-12 08:39:38
-->

<script setup lang="ts">
import SetColumnValue from '../../SetColumnValue/index.vue'
import { usePage } from './usePage'

const props = defineProps({
  title: {
    type: String,
    default: '设置',
  },
  data: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const textareaRef = ref()

const {
  form,
  onInit,
  closeDialog,
  dialog,
  setColumnComplete,
  onClose,
  onComplete,
  loading,
} = usePage(props, emits, textareaRef)

// 初始化
onMounted(() => {
  onInit()
})
</script>

<template>
  <el-dialog
    :model-value="true"
    :before-close="onClose"
    :title="props.title"
    width="850px"
    center
  >
    <div v-loading="loading" id="pdfHtml" ref="textareaRef">
      <div v-html="form.templateContent" />
    </div>

    <div>
      <el-button @click="onClose">取 消</el-button>
      <el-button
        :loading="loading"
        type="primary"
        @click="onComplete(textareaRef)"
        >确定</el-button
      >
    </div>
  </el-dialog>
  <!-- 设置模板锚点字段值 -->
  <SetColumnValue
    v-if="dialog['configColumn']"
    :row="dialog['row']"
    @close="closeDialog('configColumn')"
    @complete="setColumnComplete"
  />
</template>

<style lang="scss" scoped>
:deep(.HEZHONG) {
  color: #409eff;
  border-bottom: 1px solid #409eff;
  &.notChoose {
    color: #ff0000 !important;
    border-bottom: 1px solid #ff0000 !important;
  }
}
</style>
