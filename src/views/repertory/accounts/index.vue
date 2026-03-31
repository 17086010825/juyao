<!--
 * @Description: 进销存-结账
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-05-31 13:47:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-16 17:46:22
-->
<template>
  <div
    v-if="!isRequest"
    v-loading="loading"
    class="loading-container"
    element-loading-text="正在结账中..."
    element-loading-spinner="el-icon-loading"
    element-loading-background="#909399"
  />
  <div v-else>
    <NoData />
  </div>
</template>

<script setup lang="ts">
import * as api from '@/api/inAndOutManagement'
import { successMessage } from '@/utils/message'
import { isLoading as loading } from '@/utils/http'
import { onMounted, reactive } from 'vue'
import { ElMessageBox } from 'element-plus'
import NoData from '../dialog/NoData.vue'

const data = reactive({
  isRequest: false,
})
const isRequest = toRef(data, 'isRequest')

onMounted(() => {
  ElMessageBox.confirm('确定要结账吗?', {
    cancelButtonText: '点错了',
    confirmButtonText: '我要结账',
    type: 'warning',
  })
    .then(() => {
      onCheckOut()
    })
    .catch(() => {
      data.isRequest = true
    })
})

async function onCheckOut() {
  const res = await api.settleAccounts()
  successMessage('结账成功!')
  data.isRequest = true
}
</script>

<style lang="scss" scoped>
.loading-container {
  display: flex;
  justify-content: center;
  align-items: center;
  width: 100%;
  height: calc(100vh - 76px);
  position: fixed;
  top: 80px;
  left: 0;
  z-index: 9;
  background: #ffffff;
  font-size: 4rem;
}
:deep() .el-loading-text {
  font-size: 1.5rem;
  color: #fff;
  font-weight: bold;
}
:deep() .el-loading-spinner i {
  color: #fff;
}
:deep() .el-loading-spinner {
  top: 35%;
  left: 4%;
}
:deep() .no-data-box {
  height: calc(100vh - 200px);
}
</style>
