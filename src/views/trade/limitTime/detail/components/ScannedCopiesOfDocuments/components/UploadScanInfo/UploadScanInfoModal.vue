<!--
 * @Author: bowen
 * @Date: 2023-02-06 15:02:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-03 14:56:58
 * @Description: 新增贷款信息
-->

<script setup lang="ts">
import { ElMessage } from 'element-plus'
import UploadLoanImageVue from '@/views/trade/limitTime/detail/components/ScannedCopiesOfDocuments/components/UploadScanInfo/UploadLoanImage.vue'

import * as api from '@/api/trade/limit/detail/scan'

import { useInfoStore } from '@/views/trade/limitTime/detail/store/useInfoStore'
import { useScanInfoStore } from '@/views/trade/limitTime/detail/store/useScanInfoStore'

const infoStore = useInfoStore()
const scanInfoStore = useScanInfoStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  list: [
    // fake数据
    // {
    //   url: 'http://192.168.0.3/8888/second_deal/2023/02/11/15690311636958128.webp',
    //   fileSubType: 1,
    //   fileSubTypeName: '主贷人身份证反面',
    //   fileType: 4,
    //   fileTypeName: '业主材料扫描件',
    // },
  ],
})

const handleUpload = async (arr) => {
  form.list = arr
}

const handleSubmit = async () => {
  submitLoading.value = true
  try {
    await api.createData({ list: form.list, dealId: infoStore.primaryId })
    ElMessage.success('上传成功!')
    scanInfoStore.getInfo()
    emits('close')
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}

watch(
  () => props.visible,
  (visible) => {
    if (visible) {
      form.list = []
    }
  },
)
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
  >
    <el-form ref="modalFormRef" :model="form">
      <el-form-item>
        <UploadLoanImageVue
          file-type="second_deal"
          :max="20"
          :img-list="form.list"
          @upload="handleUpload"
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
