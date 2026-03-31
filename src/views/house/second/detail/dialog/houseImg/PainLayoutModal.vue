<!--
 * @Author: bowen
 * @Date: 2023-02-21 16:20:41
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-21 16:55:19
 * @Description: 绘制户型图modal
-->
<script lang="ts" setup>
import PainLayout from '@/components/PainLayout/index.vue'
const props = defineProps({
  visible: Boolean,
})
const emit = defineEmits(['close'])

const layoutSrc = ref('')

const onCancel = () => {
  emit('close')
}
const onSubmit = () => {
  console.log('提交')
}

const handleExportSrc = (src) => {
  console.log('🚀 ~ file: index.vue:67 ~ handleExportSrc ~ src:', src)
  layoutSrc.value = src
  const img = new Image()
  img.src = src
  const newWin = window.open('', '_blank')
  newWin.document.write(img.outerHTML)
  newWin.document.title = '预览'
  newWin.document.close()
}
</script>
<template>
  <el-dialog
    :model-value="visible"
    title="绘制户型图"
    fullscreen
    destroy-on-close
    :close-on-press-escape="false"
    :before-close="onCancel"
  >
    <PainLayout @export-src="handleExportSrc" />
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取 消</el-button>
        <el-tooltip effect="dark" content="请先点击导出" placement="top-start">
          <el-button type="primary" :disabled="!layoutSrc" @click="onSubmit">提 交</el-button>
        </el-tooltip>
      </span>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped></style>
