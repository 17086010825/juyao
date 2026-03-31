<!--
 * @Description: 买二手-带看详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 16:15:30
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 16:25:27
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useTakeDetailDialog from '@/views/customer/source/take/hook/useTakeDetailDialog'

const emits = defineEmits(['close', 'submit'])
const { getDetail, takeDetailState, closeTakeDetailDialog } = useTakeDetailDialog()
const props = defineProps({
  // 约看id
  bookedId: {
    type: String,
    required: true,
  },
  // 客源id
  guestId: {
    type: String,
    required: true,
  },
  // 需求id
  demandId: {
    type: String,
    required: true,
  },
})

const init = () => {
  getDetail(props.bookedId)
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="带看信息"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeTakeDetailDialog(emits)
        }
      "
    >
      <el-descriptions class="des-table" :column="2" border>
        <el-descriptions-item width="120px">
          <template #label>
            <div class="cell-item">客源</div>
          </template>
          {{ takeDetailState.basicData?.guestName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item width="120px">
          <template #label>
            <div class="cell-item">小区名称</div>
          </template>
          {{ takeDetailState.basicData?.villageName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">居室</div>
          </template>
          {{ takeDetailState.basicData?.roomName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">建筑面积</div>
          </template>
          {{ takeDetailState.basicData?.areaName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">朝向</div>
          </template>
          {{ takeDetailState.basicData?.orientationName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">楼层</div>
          </template>
          {{ takeDetailState.basicData?.floorName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">总价（万元）</div>
          </template>
          {{ takeDetailState.basicData?.totalPrice || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">带看时间</div>
          </template>
          {{ takeDetailState.basicData?.lookTime || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">房主确认</div>
          </template>
          {{ takeDetailState.basicData?.contactConfirmName || '-' }}
        </el-descriptions-item>
        <el-descriptions-item>
          <template #label>
            <div class="cell-item">客户确认</div>
          </template>
          {{ takeDetailState.basicData?.guestConfirmName || '-' }}
        </el-descriptions-item>
      </el-descriptions>

      <el-descriptions class="des-table" :column="2" border>
        <el-descriptions-item width="180px">
          <template #label>
            <div class="cell-item">带看经纪人</div>
          </template>
          {{ takeDetailState.basicData?.createByName || '-' }}
        </el-descriptions-item>
      </el-descriptions>

      <el-descriptions class="des-table" :column="2" border>
        <el-descriptions-item width="180px">
          <template #label>
            <div class="cell-item">房评</div>
          </template>
          {{ takeDetailState.basicData?.commentRemark || '-' }}
        </el-descriptions-item>
      </el-descriptions>

      <el-descriptions class="des-table" :column="2" border>
        <el-descriptions-item width="180px">
          <template #label>
            <div class="cell-item">带看反馈</div>
          </template>
          {{ takeDetailState.basicData?.lookRemark || '-' }}
        </el-descriptions-item>
      </el-descriptions>
      <el-descriptions class="des-table" :column="2" border>
        <el-descriptions-item width="180px">
          <template #label>
            <div class="cell-item">反馈图片</div>
          </template>
          <div class="des-wrap jy-align-start image-gap">
            <el-image
              v-for="(url, index) in takeDetailState.basicData?.lookUrl"
              :key="index"
              style="width: 140px"
              :src="url"
              fit="contain"
            />
          </div>
        </el-descriptions-item>
      </el-descriptions>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.image-gap {
  gap: 10px;
  padding-bottom: 10px;
}
.no-border {
  border-bottom: none !important;
}
</style>
