<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-08 14:21:41
 * @Description: modal模板
-->
<script setup lang="ts">
import prevPng from '@/assets/prev.png'
import nextPng from '@/assets/next.png'
defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  url: {
    type: String,
    default() {
      return ''
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const pdfRef = ref(null)

const handlePrev = () => {
  pdfRef.value.prev()
}
const handleNext = () => {
  pdfRef.value.next()
}
</script>

<template>
  <el-dialog :model-value="visible" destroy-on-close fullscreen @close="emits('close')">
    <div class="pdf_body">
      <div class="prev" @click="handlePrev">
        <img :src="prevPng" />
      </div>
      <PdfView ref="pdfRef" class="pdf" :src="url" />
      <div class="next" @click="handleNext">
        <img :src="nextPng" />
      </div>
    </div>
  </el-dialog>
</template>

<style lang="scss" scoped>
.pdf_body {
  position: relative;
  display: flex;
  .prev {
    width: 100px;
    height: 100px;
    position: absolute;
    left: 0;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
  }
  .pdf {
    margin: 0 auto;
  }
  .next {
    width: 100px;
    height: 100px;
    position: absolute;
    right: 0;
    top: 50%;
    transform: translateY(-50%);
    cursor: pointer;
  }
}
</style>
