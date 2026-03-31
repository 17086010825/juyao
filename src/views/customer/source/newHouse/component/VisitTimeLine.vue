<!--
 * @Description: 到访时间线
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-17 11:21:00
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 09:17:06
-->
<script setup lang="ts">
const props = defineProps({
  // 到访data
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

// 商户端审核
const businessCheckList = computed(() => {
  return props.data?.businessCheckList || []
})

// 新房平台端审核
const newHouseCheckList = computed(() => {
  return props.data?.newHouseCheckList || []
})

// 展示商户端审核时间线（待审核不展示）
const businessCheckListVisible = computed(() => {
  const businessCheckList = props.data?.businessCheckList || []
  console.log('🚀 ~ file: VisitTimeLine.vue:33 ~ businessCheckList', businessCheckList)
  return businessCheckList.some((v) => v.checkStatus !== 2)
})

// 展示商户端审核时间线（待审核不展示）
const newHouseCheckListVisible = computed(() => {
  const newHouseCheckList = props.data?.newHouseCheckList || []
  return newHouseCheckList.some((v) => v.checkStatus !== 2)
})
</script>

<template>
  <div class="visit-content">
    <el-timeline>
      <el-timeline-item type="primary" size="large" :hollow="true">
        <div class="title">到访信息</div>
        <div class="des">
          <span class="des-label">到访时间: </span>
          <span class="des-content">{{ data.visitTime || '-' }}</span>
        </div>
        <div class="des-table-wrap">
          <span class="des-label">到访凭证: </span>
          <div class="des-content">
            <div class="des-wrap jy-align-start image-gap">
              <ImageViewer :height="80" :width="140" :img-list="data?.visitUrl.map((e) => ({ url: e }))" />
            </div>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">操作人: </span>
                <span class="des-content">{{ data.createByName || '-' }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">操作时间: </span>
                <span class="des-content">{{ data.createTime || '-' }}</span>
              </div>
            </div>
          </div>
        </div>
      </el-timeline-item>

      <!-- 商户端审核样式： 总共三种状态：待审核：2、已通过：3、已驳回：5 -->
      <template v-if="businessCheckListVisible">
        <el-timeline-item
          v-for="(item, index) in businessCheckList"
          :key="index"
          type="primary"
          size="large"
          :hollow="true"
        >
          <!-- 已通过样式 -->
          <div v-if="item.checkStatus === 3" class="timeline-wrap">
            <span class="sub-title jy-bg-green">已通过</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ item.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ item.updateTime || '-' }}</span>
              </div>
            </div>
          </div>

          <!-- 已驳回样式 -->
          <div v-if="item.checkStatus === 5">
            <div class="timeline-wrap">
              <span class="sub-title jy-bg-red">已驳回</span>
              <div class="des-flex des-gap">
                <div class="des-wrap">
                  <span class="des-label jy-font-gray">审核人: </span>
                  <span class="des-content">{{ item.updateByName || '-' }}</span>
                </div>
                <div class="des-wrap">
                  <span class="des-label jy-font-gray">审核时间: </span>
                  <span class="des-content">{{ item.updateTime || '-' }}</span>
                </div>
              </div>
            </div>
            <div class="des-wrap label-width">
              <span class="des-label jy-font-gray">驳回原因: </span>
              <span class="des-content padding-left-10">{{ item.rejectReason || '-' }}</span>
            </div>
          </div>
        </el-timeline-item>
      </template>

      <!-- 新房平台审核样式： 总共三种状态：待审核：2、已通过：3、已驳回：5 -->
      <template v-if="newHouseCheckListVisible">
        <el-timeline-item
          v-for="(item, index) in newHouseCheckList"
          :key="index"
          type="primary"
          size="large"
          :hollow="true"
        >
          <!-- 已通过样式 -->
          <div v-if="item.checkStatus === 3" class="timeline-wrap">
            <span class="sub-title jy-bg-green">已通过</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ item.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ item.updateTime || '-' }}</span>
              </div>
            </div>
          </div>

          <!-- 已驳回样式 -->
          <div v-if="item.checkStatus === 5">
            <div class="timeline-wrap">
              <span class="sub-title jy-bg-red">已驳回</span>
              <div class="des-flex des-gap">
                <div class="des-wrap">
                  <span class="des-label jy-font-gray">审核人: </span>
                  <span class="des-content">{{ item.updateByName || '-' }}</span>
                </div>
                <div class="des-wrap">
                  <span class="des-label jy-font-gray">审核时间: </span>
                  <span class="des-content">{{ item.updateTime || '-' }}</span>
                </div>
              </div>
            </div>
            <div class="des-wrap label-width">
              <span class="des-label jy-font-gray">驳回原因: </span>
              <span class="des-content padding-left-10">{{ item.rejectReason || '-' }}</span>
            </div>
          </div>
        </el-timeline-item>
      </template>
    </el-timeline>
  </div>
</template>

<style lang="scss" scoped>
.visit-content {
  .title {
    font-size: 18px;
    font-weight: bold;
    line-height: 22px;
    padding-bottom: 10px;
  }

  .des-wrap {
    min-width: 150px;
  }

  .timeline-wrap {
    display: flex;
    align-items: center;
    padding-bottom: 15px;
    .sub-title {
      display: inline-block;
      margin-right: 14px;
    }
  }
  .label-width {
    margin-left: 70px;
    padding-bottom: 15px;
  }
  .padding-left-10 {
    padding-left: 10px;
  }

  .des {
    font-size: 15px;
    padding-bottom: 10px;
    .des-label {
      min-width: 70px;
      display: inline-block;
    }
  }
  .des-table-wrap {
    display: flex;
    padding-bottom: 10px;
    .des-label {
      min-width: 80px;
    }
    .des-content {
      width: 100%;
      .des-table {
        padding-bottom: 10px;
      }
    }
  }
  .des-flex {
    display: flex;
    align-items: flex-start;
    font-size: 15px;
    .des-wrap {
      .des-content {
        padding-left: 10px;
        color: #303133;
      }
    }
  }
  .image-gap {
    gap: 10px;
    min-height: 80px;
    padding-bottom: 10px;
  }
}
:deep(.el-timeline-item) {
  padding-bottom: 0;
}
</style>
