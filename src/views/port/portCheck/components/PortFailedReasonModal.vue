<!--
 * @Author: bowen
 * @Date: 2022-09-20 13:14:49
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-20 13:31:13
 * @Description: 端口绑定失败原因
-->
<script setup lang="ts">
const props = defineProps({
  visible: { type: Boolean, required: true, default: false },
  data: { type: String, default: '' },
})
const emits = defineEmits(['handleClose'])
const texts = computed(() => props.data.split('\r\n'))
</script>

<template>
  <el-dialog :model-value="visible" width="600px" title="端看绑定详情" @close="emits('handleClose')">
    <div v-for="(item, index) in texts" :key="index" class="reason-info">
      {{ item }}
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="emits('handleClose')">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped>
.reason-info {
  padding: 10px;
}
</style>
