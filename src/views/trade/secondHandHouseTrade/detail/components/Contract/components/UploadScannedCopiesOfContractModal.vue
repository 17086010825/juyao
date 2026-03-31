<!--
 * @Author: bowen
 * @Date: 2023-02-08 15:36:01
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-18 10:39:26
 * @Description: 上传合同扫描件
-->
<script setup lang="ts">
import { uploadScannedContract } from '@/api/trade/Contracts'
import ImageUploadVue from '@/components/ReUpload/ImageUpload.vue'
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String as PropType<'add' | 'edit' | 'discharge'>,
  row: Object,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  imgList: [],
})

const handleSubmit = () => {
  uploadScannedContract({
    id: props.row.id,
    uploadUrl: form.imgList,
    version: props.row.version,
  }).then(() => {
    emits('close')
  })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form ref="modalFormRef" :model="form">
      <div>请上传已完成签字盖章的合同扫描件</div>

      <el-form-item style="margin-top: 32px">
        <ImageUploadVue
          :img-list="form.imgList"
          @upload="(data) => (form.imgList = data)"
          file-type="second_deal"
          suggest-size-label="请上传已完成签字盖章的合同扫描件;支持格式:jpg、jpeg、png"
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
