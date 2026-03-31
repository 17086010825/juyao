<!--
 * @Author: bowen
 * @Date: 2023-02-06 18:09:48
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-19 21:29:00
 * @Description: 办件进度
-->
<script setup lang="ts">
import TradeCardVue from '@/views/trade/components/TradeCard.vue'
import ProgressSuccessIcon from '@/assets/progress_success.png'
import ProgressSuccessMoreIcon from '@/assets/progress_success_more.png'
import ProgressBgGreyIcon from '@/assets/progress_bg_grey.png'
import ProgressBgIcon from '@/assets/progress_bg.png'
import ProgressMoreIcon from '@/assets/progress_more.png'
import settingNoContentIcon from '@/assets/setting_no_content.png'

import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

const infoStore = useInfoStore()

/** 展示省略节点的index */
const showOmittedIndex = ref([])
/** 展示完成的省略节点的index */
const showSuccessOmittedIndex = ref([])
/** 展示中间节点的index */
const showMidIndex = ref()

watchEffect(() => {
  const list = infoStore.tradeInfoOverView.dealSecondHandleVOList || []
  if (list.length === 3) {
    if (list[1].nodeStatus === 1) {
      showMidIndex.value = 1
    } else if (list[1].nodeStatus === 3) {
      showSuccessOmittedIndex.value[0] = 1
    }
  } else if (list.length === 4) {
    if (list[1].nodeStatus === 1) {
      showOmittedIndex.value[0] = 1
      showMidIndex.value = list.length / 2
    } else if (list[2].nodeStatus === 1) {
      showOmittedIndex.value[0] = 2
    }

    if (list[1].nodeStatus === 3) {
      showSuccessOmittedIndex.value[0] = 1
    }
  } else if (list.length >= 5) {
    const inProgressIndex = list.findIndex((i) => i.nodeStatus === 2)
    const mid = list.length / 2
    showMidIndex.value = mid
    if (inProgressIndex === 0) {
      showOmittedIndex.value[0] = mid - 1
      showOmittedIndex.value[1] = mid + 1
    } else {
      showSuccessOmittedIndex.value[0] = inProgressIndex - 1
      showMidIndex.value = inProgressIndex
      showOmittedIndex.value[1] = inProgressIndex + 1
    }
  }
})
</script>

<template>
  <TradeCardVue
    title="办件进度"
    has-right
    :has-sub="false"
    type="setting"
    :color-type="
      infoStore.tradeInfoOverView.dealSecondHandleVOList ? 'success' : 'warning'
    "
    :perm="['noPerm']"
    @right-click="infoStore.activeTab = 'progress'"
  >
    <template #right> 查看详情</template>
    <div
      v-if="infoStore.primaryInfo.handleStatus === 3"
      class="jy-flex-col jy-align-center jy-justify-center"
      style="min-height: inherit"
    >
      <!-- 无办件 -->
      <div style="font-size: 20px; color: var(--jy-color-grey)">无办件</div>
    </div>
    <div
      v-else-if="infoStore.tradeInfoOverView.dealSecondHandleVOList?.length"
      style="padding: 32px"
    >
      <el-steps align-center>
        <template
          v-for="(item, index) in infoStore.tradeInfoOverView
            .dealSecondHandleVOList"
          :key="item.id"
        >
          <!-- 第一步 / 最后一步 -->
          <el-step
            v-if="
              index === 0 ||
              index + 1 ===
                infoStore.tradeInfoOverView.dealSecondHandleVOList.length
            "
            :description="item.nodeName"
          >
            <template #icon>
              <div v-if="item.nodeStatus === 1" class="icon">
                <img :src="ProgressBgGreyIcon" />
                <div class="icon_number">{{ index + 1 }}</div>
              </div>
              <div v-if="item.nodeStatus === 2" class="icon">
                <img :src="ProgressBgIcon" />
                <div class="icon_number">{{ index + 1 }}</div>
              </div>
              <img v-if="item.nodeStatus === 3" :src="ProgressSuccessIcon" />
            </template>
          </el-step>

          <!-- 完成的缩略节点 -->
          <el-step
            v-else-if="
              item.nodeStatus === 3 && showSuccessOmittedIndex.includes(index)
            "
          >
            <template #icon> <img :src="ProgressSuccessMoreIcon" /> </template>
          </el-step>

          <!-- 进行中的节点 -->
          <el-step
            v-else-if="item.nodeStatus === 2"
            :description="item.nodeName"
          >
            <template #icon>
              <div class="icon">
                <img :src="ProgressBgIcon" />
                <div class="icon_number">{{ index + 1 }}</div>
              </div>
            </template>
          </el-step>

          <!-- 未完成的节点缩略 -->
          <el-step
            v-else-if="
              item.nodeStatus === 1 && showOmittedIndex.includes(index)
            "
          >
            <template #icon> <img :src="ProgressMoreIcon" /> </template>
          </el-step>
          <!-- 未完成的节点 -->
          <el-step
            v-else-if="item.nodeStatus === 1 && showMidIndex === index"
            :description="item.nodeName"
          >
            <template #icon>
              <div class="icon">
                <img :src="ProgressBgGreyIcon" />
                <div class="icon_number">{{ index + 1 }}</div>
              </div>
            </template>
          </el-step>
        </template>

        <!--

       -->
      </el-steps>
    </div>
    <div v-else class="jy-flex-col jy-align-center">
      <img :src="settingNoContentIcon" class="no_content" />
      <el-button
        type="primary"
        plain
        round
        class="btn"
        @click="infoStore.activeTab = 'progress'"
        >去设置</el-button
      >
    </div>
  </TradeCardVue>
</template>

<style lang="scss" scoped>
:deep(.el-step.is-center .el-step__description) {
  padding: 0;
  font-size: 12px;
  color: #1f2329;
}
.icon {
  position: relative;
  width: 33px;
  height: 33px;
  &_number {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    font-size: 20px;
    font-weight: 500;
    color: #ffffff;
  }
}
.no_content {
  width: 100px;
  height: 80px;
  margin: 7px 0 6px;
}
.btn {
  width: 120px;
  margin-bottom: 16px;
}
:deep(.el-button.is-round) {
  border-radius: var(--el-border-radius-round);
}
</style>
