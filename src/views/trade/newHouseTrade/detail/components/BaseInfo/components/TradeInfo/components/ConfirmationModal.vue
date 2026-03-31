<!--
 * @Author: bowen
 * @Date: 2023-02-22 15:31:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-26 08:21:52
 * @Description: 确认成销modal
-->
<script setup lang="ts">
import * as api from '@/api/trade/newHouse/detail/index'
import { ElMessage } from 'element-plus'

import { useInfoStore } from '@/views/trade/newHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

defineProps({
  visible: Boolean,
})
const emits = defineEmits(['close', 'refresh'])

const submitLoading = ref(false)
const imgs = reactive([])
const url = ref('')

const handleUpload = (e) => {
  Object.assign(imgs, e)
  url.value = e[0]
}

const handleSubmit = async () => {
  submitLoading.value = true
  try {
    await api.confirmationIntoSales({ url: url.value, id: infoStore.primaryId })
    ElMessage.success('确认成销成功!')
    emits('close')
    emits('refresh')
  } catch (error) {
  } finally {
    submitLoading.value = false
  }
}
</script>

<template>
  <el-dialog :model-value="visible">
    <template #header>
      <div class="jy-flex-row">
        成销确认
        <el-popover
          placement="right"
          :width="400"
          trigger="hover"
          effect="dark"
        >
          <template #reference>
            <IconifyIconOffline
              icon="question-filled"
              class="iconify-question"
            />
          </template>
          <div>成销：开发商已经收到银行/购房客户的全款</div>
        </el-popover>
      </div>
    </template>
    <div>
      <div class="jy-align-center">
        <IconifyIconOffline icon="warn-triangle-filled" class="iconify-warn" />
        <div style="margin-left: 36px">是否确认成销</div>
      </div>
      <ImageUpload
        file-type="first_deal"
        accept="image/png,image/jpeg"
        :imgList="imgs"
        :max="1"
        @upload="handleUpload"
        suggest-size-label="限1张图片,支持jpg、png、jpeg、gif格式;非必填"
      />
    </div>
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

<style lang="scss" scoped>
.iconify-question {
  color: #ff9800;
  font-size: 1rem;
  position: relative;
  top: -8px;
  left: 2px;
}
.iconify-warn {
  color: #ff9800;
  font-size: 1.5rem;
}
</style>
