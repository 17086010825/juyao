<!--
 * @Author: bowen
 * @Date: 2022-10-12 09:14:47
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-18 09:10:46
 * @Description: 电子合同
-->
<script setup lang="ts">
import { useInfoStore } from '../../store/useInfoStore'
import AddModalVue from './components/AddModal/index.vue'
import PreviewPdfVue from './components/PreviewPdf/index.vue'
import useList from './hooks/useList'
import PdfCardVue from './components/PdfCard.vue'

const infoStore = useInfoStore()

const props = defineProps({
  id: { type: String, required: true },
  hideEditBtn: Boolean,
})

const addModal = reactive({
  visible: false,
  title: '添加电子合同',
})

const pdfModal = reactive({
  visible: false,
  title: '预览PDF',
  url: '',
})

const { list, get } = useList(props.id)

const handlePreviewPdf = (url) => {
  pdfModal.visible = true
  pdfModal.url = url
}

get()
</script>

<template>
  <div>
    <div>
      <el-button v-if="!hideEditBtn" type="primary" @click="addModal.visible = true">添加合同</el-button>
    </div>
    <el-space class="contract" wrap :size="24">
      <template v-for="item in list" :key="item.id">
        <PdfCardVue :data="item" @refresh="() => get()" @preview-pdf="handlePreviewPdf" />
      </template>
    </el-space>
    <AddModalVue
      :visible="addModal.visible"
      :title="addModal.title"
      :house-id="id"
      @close="addModal.visible = false"
      @after-modal-submit="
        () => {
          addModal.visible = false
          get()
        }
      "
    />
    <!-- TODO:预览对接 -->
    <PreviewPdfVue :visible="pdfModal.visible" :url="pdfModal.url" @close="pdfModal.visible = false" />
  </div>
</template>

<style lang="scss" scoped>
.contract {
  margin-top: 24px;
}
</style>
