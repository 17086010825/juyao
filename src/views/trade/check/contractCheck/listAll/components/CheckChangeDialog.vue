<script setup lang="ts">
import { errorMessage, successMessage } from '/@/utils/message'

const props = defineProps({
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close'])

function onClose() {
  emits('close')
}
</script>
<template>
  <div>
    <el-dialog
      width="400"
      title="内容"
      :model-value="true"
      :before-close="onClose"
    >
      {{ row.changeValue }}
      <footer class="footer flex justify-end">
        <el-button type="primary" @click="onClose">关 闭</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
