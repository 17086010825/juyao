<!--
 * @Description: 金融需求进展card
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 15:47:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-22 11:05:15
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const { detailState } = useDetailStore()
const route = useRoute()

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
})
</script>

<template>
  <div class="progress-card">
    <el-row class="content">
      <el-col :span="5" class="content-item">
        <text-item label="状态">{{ detailState.activeDetail?.demandStatus === 1 ? '已成交' : '维护中' }}</text-item>
      </el-col>
      <el-col :span="5" class="content-item">
        <text-item label="委托时间">{{ detailState.activeDetail?.createTime || '-' }}</text-item>
      </el-col>
      <el-col :span="5" class="content-item">
        <text-item label="最近维护时间">{{ detailState.activeDetail?.lastWorkTime || '-' }}</text-item>
      </el-col>
      <el-col :span="5" class="content-item">
        <text-item label="维护情况">{{ detailState.activeDetail?.lastMaintainDay }}天未维护</text-item>
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.progress-card {
  border-bottom: 1px solid #dbdee9;
  .content {
    display: flex;
    justify-content: space-evenly;
    align-items: center;
    background: #f4f4f4;
    padding: 6px 10px;
    border: 1px solid #dbdee9;
    border-bottom: none;
    .content-item {
      padding-top: 10px;
    }
  }
}
</style>
