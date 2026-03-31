<!--
 * @Description: PDF预览
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-16 10:44:33
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-16 10:50:55
 * @FilePath: \juyao-platform\src\components\RePDF\PdfView.vue
-->
<script lang="ts" setup>
import { ref, watchEffect } from 'vue'
import * as PDFJS from 'pdfjs-dist'

if (!PDFJS) {
  throw new Error('pdfjs 未引入')
}
// 设置pdf.worker.js文件的引入地址
PDFJS.GlobalWorkerOptions.workerSrc =
  // 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.15.349/pdf.worker.min.js'
  'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.8.335/pdf.worker.min.js'

const props = defineProps({
  src: {
    type: String,
    default: '',
  },
})
const scale = ref(1) // 缩放倍率
const numPages = ref(1) // pdf总页数
const currentNumPage = ref(1) // pdf当前展示页数

const renderPdf = (src: string) => {
  const task = PDFJS.getDocument(src)
  task.promise.then((pdfDoc: any) => {
    numPages.value = pdfDoc.numPages // pdf的总页数
    // 获取第1页的数据
    pdfDoc.getPage(currentNumPage.value).then((page: any) => {
      // 设置canvas相关的属性
      const canvas: HTMLCanvasElement = document.querySelector('#pdf') as HTMLCanvasElement
      const ctx: CanvasRenderingContext2D = canvas.getContext('2d') as CanvasRenderingContext2D
      const dpr = window.devicePixelRatio || 1
      const viewport = page.getViewport({ scale: 1 * dpr * scale.value })
      canvas.width = viewport.width
      canvas.height = viewport.height
      canvas.style.width = `${viewport.width}px`
      canvas.style.height = `${viewport.height}px`
      const renderContext = {
        canvasContext: ctx,
        viewport,
      }
      // 数据渲染到canvas画布上
      page.render(renderContext)
    })
  })
}
watchEffect(() => {
  if (props.src) {
    renderPdf(props.src)
  }
})
/**
 * @description: 改变倍率
 * @param {*} value
 * @return {*}
 */
const onChangeScale = (value: number) => {
  scale.value = value
}
/**
 * @description: 下一页
 * @return {*}
 */
const next = () => {
  if (currentNumPage.value === numPages.value) {
    // 已经是最后一页了
    return
  }
  currentNumPage.value += 1
  renderPdf(props.src)
}

/**
 * @description: 上一页
 * @return {*}
 */
const prev = () => {
  if (currentNumPage.value === 1) {
    // 这是第一页
    return
  }
  currentNumPage.value -= 1
  renderPdf(props.src)
}
defineExpose({
  onChangeScale,
  next,
  prev,
  currentPage: currentNumPage.value,
  totalPage: numPages.value,
})
</script>
<template>
  <canvas id="pdf" />
</template>
