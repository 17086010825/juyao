<!--
 * @Author: bowen
 * @Date: 2023-02-11 09:54:03
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-20 18:50:48
 * @Description: 卡片详情
-->
<script setup lang="ts">
import * as api from '@/api/trade/rent/detail/index'
import { ElMessage } from 'element-plus'

const props = defineProps({
  visible: Boolean,
  data: Object as PropType<any>,
})
const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)

const form = reactive({
  imgs: [],
})

const handleUpload = (e) => {
  form.imgs = e
}

const handleSubmit = async () => {
  await api.documentaryProofOfUpload({ id: props.data.id, imgs: form.imgs })
  ElMessage.success('上传成功!')
  emits('close')
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    title="上传材料"
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <ImageUpload
      file-type="lease_deal"
      accept="image/png,image/jpeg"
      tip="不超过20张,格式jpg,png,jpeg"
      :imgList="form.imgs"
      :max="20"
      @upload="handleUpload"
    />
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
