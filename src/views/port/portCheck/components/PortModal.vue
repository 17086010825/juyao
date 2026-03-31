<!--
 * @Author: bowen
 * @Date: 2022-09-16 13:34:37
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-16 16:39:58
 * @Description: modal内嵌端口信息
-->
<script setup lang="ts">
import PortList from '@/views/port/info/index.vue'
defineProps({
  visible: { type: Boolean, required: true, default: false },
})
const emits = defineEmits(['handleClose', 'handleClickRow'])
</script>

<template>
  <el-dialog :model-value="visible" width="1040px" title="选择端口" @close="emits('handleClose')">
    <PortList select @handle-click-row="(row) => emits('handleClickRow', row)" />
  </el-dialog>
</template>

<style lang="scss" scoped></style>
