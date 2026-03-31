<!--
 * @Description: 需求进展信息-部分字段展示
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 13:02:46
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 09:22:04
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
const props = defineProps({
  // 状态
  status: {
    type: String,
    required: true,
  },
  // 委托时间
  time: {
    type: String,
    required: true,
  },
  // 是否展示沟通阶段
  showStage: {
    type: Boolean,
    default: true,
  },
  // 沟通阶段
  stage: {
    type: String,
    default: '',
  },
})
</script>

<template>
  <div class="progress-part-card">
    <el-row class="content">
      <el-col :span="6" class="content-item">
        <text-item label="状态">{{ props.status }}</text-item>
      </el-col>
      <el-col v-if="props.showStage" :span="6" class="content-item">
        <text-item label="沟通阶段">{{ props.stage || '-' }}</text-item>
      </el-col>
      <el-col :span="6" class="content-item">
        <text-item label="委托时间">{{ props.time || '-' }}</text-item>
      </el-col>
    </el-row>
  </div>
</template>

<style lang="scss" scoped>
.progress-part-card {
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
