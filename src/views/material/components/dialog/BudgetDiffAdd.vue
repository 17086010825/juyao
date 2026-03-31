<!--
 * @Description: 工程预算决算差异表 决算
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2022-02-08 19:04:34
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-02-09 08:10:46
-->

<template>
  <el-dialog
    v-if="$props.data.visible"
    width="1200px"
    :model-value="$props.data.visible"
    :before-close="onClose"
    title="新增"
  >
    <template #footer>
      <div class="hz-pr30">
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

function onClose() {
  emit('close')
}

function onSubmit() {
  emit('complete')
}
</script>
