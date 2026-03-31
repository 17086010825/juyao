<!--
 * @Author: bowen
 * @Date: 2022-10-26 14:13:53
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-03 09:28:02
 * @Description: pdf card
-->
<script setup lang="ts">
import useMessage from '@/views/house/newHouse/hooks/useMessage'
import PdfPng from '@/assets/pdf1.png'
import { deleteElectronicContracts } from '@/api/house/newHouse/detail'
const props = defineProps({
  data: { type: Object },
})
const emits = defineEmits(['refresh', 'previewPdf'])
const { messageBox } = useMessage()
const handleDelete = () => {
  messageBox(
    '删除',
    () => deleteElectronicContracts({ id: props.data.id, version: props.data.version }),
    'warning'
  ).then(() => {
    emits('refresh')
  })
}
</script>

<template>
  <el-card class="card" :body-style="{ padding: '0px' }">
    <div>
      <img :src="PdfPng" class="image" />
      <div class="content" style="padding: 14px; display: flex; flex-direction: column">
        <div>{{ data.dealName }}</div>
        <div>开始时间：{{ data.startTime }}</div>
        <div>结束时间：{{ data.endTime }}</div>
      </div>
      <div class="tool">
        <el-button link type="primary" @click="emits('previewPdf', data.dealUrl)">预览</el-button>
        <el-button link type="danger" @click="handleDelete">删除</el-button>
      </div>
    </div>
  </el-card>
</template>

<style lang="scss" scoped>
.card {
  position: relative;
  width: 250px;
  min-height: 300px;
  .image {
    height: 180px;
    margin: 24px auto 12px;
  }
  .content {
    font-size: 14px;
  }
  .tool {
    display: flex;
    align-items: center;
    justify-content: space-evenly;
    height: 48px;
    border-top: 1px solid rgba(0, 0, 0, 0.06);
  }
}
</style>
