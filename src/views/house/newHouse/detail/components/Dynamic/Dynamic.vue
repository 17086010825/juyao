<!--
 * @Author: bowen
 * @Date: 2022-11-08 15:53:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-01 15:55:37
 * @Description: 动态
-->
<script setup lang="ts">
import { ElStep, ElSteps, ElTimeline, ElTimelineItem } from 'element-plus'
import { useDynamicStore } from './store/useDynamicStore'

import stepDefaultIcon from '@/assets/step_default.png'
import stepSuccessIcon from '@/assets/step_success.png'

const dynamicStore = useDynamicStore()

const props = defineProps({
  id: { type: String, required: true },
})

/**
 * @description:改变批次
 * @param {*} item
 * @return {*}
 */
const handleChangeBatch = (item) => {
  if (!item.optionCode) {
    dynamicStore.batch = null
    dynamicStore.getBuildingDynamic()
    return
  }
  dynamicStore.batch = item.optionCode
  dynamicStore.getBuildingDynamicFromBatch()
}

/**
 * @description:全部批次下改变tag
 * @param {*} item
 * @return {*}
 */
const handleChangeTag = (item) => {
  dynamicStore.activeTag = item.labelCode
  dynamicStore.getBuildingDynamic()
}

onMounted(() => {
  dynamicStore.houseId = props.id
  dynamicStore.getDynamicTagList()
  dynamicStore.getBuildingDynamic()
})
</script>

<template>
  <div>
    <div class="nav jy-flex-row">
      <div
        v-for="item in dynamicStore.tagList.batchList"
        :key="item.optionCode"
        :class="[dynamicStore.batch === item.optionCode ? 'active' : '', 'nav_item']"
        @click="handleChangeBatch(item)"
      >
        {{ item.optionName }}
      </div>
    </div>
    <div v-if="dynamicStore.batch" class="batch_info jy-flex-row">
      <div class="status jy-align-center">
        <el-steps style="width: 100%">
          <el-step>
            <template #icon>
              <img :src="dynamicStore.batchData.isCollect ? stepSuccessIcon : stepDefaultIcon" />
            </template>
            <template #title>
              <div
                :class="[dynamicStore.batchData.isCollect ? 'success_name' : 'default', 'name']"
                style="margin-top: 11px"
              >
                {{ dynamicStore.batchData.collectName }}
              </div>
            </template>
            <template #description>
              <div
                :class="[dynamicStore.batchData.isCollect ? 'success_time' : 'default', 'time']"
                style="margin-top: 14px"
              >
                {{ dynamicStore.batchData.collectDate }}
              </div>
            </template>
          </el-step>
          <el-step>
            <template #icon>
              <img :src="dynamicStore.batchData.isOpen ? stepSuccessIcon : stepDefaultIcon" />
            </template>
            <template #title>
              <div
                :class="[dynamicStore.batchData.isOpen ? 'success_name' : 'default', 'name']"
                style="margin-top: 11px"
              >
                {{ dynamicStore.batchData.openName }}
              </div>
            </template>
            <template #description>
              <div
                :class="[dynamicStore.batchData.isOpen ? 'success_time' : 'default', 'time']"
                style="margin-top: 14px"
              >
                {{ dynamicStore.batchData.openDate }}
              </div>
            </template>
          </el-step>
          <el-step>
            <template #icon>
              <img :src="dynamicStore.batchData.isDelivery ? stepSuccessIcon : stepDefaultIcon" />
            </template>
            <template #title>
              <div
                :class="[dynamicStore.batchData.isDelivery ? 'success_name' : 'default', 'name']"
                style="margin-top: 11px"
              >
                {{ dynamicStore.batchData.deliveryName }}
              </div>
            </template>
            <template #description>
              <div
                :class="[dynamicStore.batchData.isDelivery ? 'success_time' : 'default', 'time']"
                style="margin-top: 14px"
              >
                {{ dynamicStore.batchData.deliveryDate }}
              </div>
            </template>
          </el-step>
        </el-steps>
      </div>
      <div class="status_info">
        <div>关联楼栋：{{ dynamicStore.batchData.tungStr }}</div>
        <div style="margin-top: 12px">关联户型：{{ dynamicStore.batchData.houseTypeStr }}</div>
      </div>
    </div>
    <div v-else class="tags">
      <el-tag
        v-for="item in dynamicStore.tagList.labelVOList"
        :key="item.labelCode"
        effect="light"
        round
        :type="dynamicStore.activeTag === item.labelCode ? '' : 'info'"
        @click="handleChangeTag(item)"
        >{{ item.labelName }}({{ item.labelSize }})</el-tag
      >
    </div>
    <div class="timeline">
      <el-timeline>
        <el-timeline-item v-for="item in dynamicStore.list" :key="item.id" type="primary" hollow hide-timestamp>
          <div class="jy-align-center">
            <div class="timestamp">
              {{ item.createTime.split(' ')[0] }}
            </div>
            <el-tag>{{ item.dynamicTypeName }}</el-tag>
          </div>
          <div class="content" v-html="item.dynamicContent" />
          <el-space warp class="img_content" :size="24">
            <el-image
              v-for="(src, index) in item.dynamicUrl"
              :key="src"
              class="img"
              :src="src"
              style="width: 150px; height: 100px"
              fit="cover"
              :preview-src-list="item.dynamicUrl"
              :initial-index="index"
            />
          </el-space>
        </el-timeline-item>
      </el-timeline>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.nav {
  margin-top: 9px;
  .nav_item {
    font-size: 16px;
    font-weight: 500;
    color: #646a73;
    line-height: 22px;
    cursor: pointer;
    &:not(:last-child) {
      margin-right: 54px;
    }
    &:first-child {
      margin-left: 34px;
    }
  }
  .active {
    position: relative;
    color: #3370ff;
    &::after {
      content: '';
      position: absolute;
      bottom: -6px;
      left: 50%;
      transform: translateX(-50%);
      width: 27px;
      height: 5px;
      background: #3370ff;
      border-radius: 3px;
    }
  }
}
.batch_info {
  margin: 0 auto;
  margin-top: 24px;
  .status {
    width: 529px;
    height: 159px;
    background: #ffffff;
    border: 1px solid #d0d6df;
    padding: 34px;
    .name {
      font-size: 16px;
      font-weight: 500;
      line-height: 22px;
    }
    .time {
      width: 106px;
      height: 20px;
      border-radius: 10px;
      font-size: 14px;
      font-weight: 500;
      line-height: 20px;
      text-align: center;
      transform: translateX(-25%);
      background: #eaebf0;
    }
    .success_name {
      color: #1aa259;
    }
    .success_time {
      color: #1aa259;
      background: #e9faf1;
    }
  }
  .status_info {
    width: 628px;
    height: 159px;
    background: #ffffff;
    border: 1px solid #d0d6df;
    border-left: 0;

    font-size: 14px;
    font-weight: 500;
    color: #1f2329;

    padding: 14px 24px;
  }
}
.tags {
  margin-top: 24px;
  margin-left: 34px;
  :deep(.el-tag) {
    padding: 7px 14px;
    font-size: 14px;
    height: 30px;
    cursor: pointer;
    &:not(:last-child) {
      margin-right: 16px;
    }
  }
}
.timeline {
  margin-top: 24px;
  margin-left: 34px;
  :deep(.el-timeline-item__node--primary) {
    border-color: #1aa259;
  }
  .timestamp {
    font-size: 16px;
    font-weight: 500;
    color: #1f2329;
    line-height: 22px;
    margin-right: 12px;
  }
  .content {
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;
    line-height: 22px;
    margin-top: 8px;
  }
}
</style>
