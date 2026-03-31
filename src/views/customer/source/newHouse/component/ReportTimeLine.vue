<!--
 * @Description:报备时间线
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-17 10:43:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-24 18:12:58
-->
<script setup lang="ts">
const props = defineProps({
  // 报备data
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

// 商户端受理
const businessAccept = computed(() => {
  return props.data?.businessAccept || {}
})

// 展示商户受理时间线（待受理不展示）
const businessAcceptVisible = computed(() => {
  const businessAccept = props.data?.businessAccept || {}
  return businessAccept.id && businessAccept.acceptStatus !== 1
})

// 新房平台端受理
const newHouseAccept = computed(() => {
  return props.data?.newHouseAccept || {}
})

// 展示新房平台受理时间线（待受理不展示）
const newHouseAcceptVisible = computed(() => {
  const newHouseAccept = props.data?.newHouseAccept || {}
  return newHouseAccept.id && newHouseAccept.acceptStatus !== 1
})

// 商户审核(2:待审核3：已通过5：已驳回)
const businessCheck = computed(() => {
  return props.data?.businessCheck || {}
})

// 展示商户端审核时间线（待审核不展示）
const businessCheckVisible = computed(() => {
  const businessCheck = props.data?.businessCheck || {}
  return businessCheck.id && businessCheck.checkStatus !== 2
})

// 新房平台审核(2:待审核3：已通过5：已驳回)
const newHouseCheck = computed(() => {
  return props.data?.newHouseCheck || {}
})

// 展示新房平台审核时间线（待审核不展示）
const newHouseCheckVisible = computed(() => {
  const newHouseCheck = props.data?.newHouseCheck || {}
  return newHouseCheck.id && newHouseCheck.checkStatus !== 2
})
</script>

<template>
  <div class="report-content">
    <el-timeline>
      <el-timeline-item type="primary" size="large" hollow="true">
        <div class="title">报备信息</div>
        <div class="des">
          <span class="des-label">客源: </span>
          <span class="des-content">{{ data.guestName || '-' }} {{ data.guestTel || '-' }}</span>
        </div>
        <div class="des">
          <span class="des-label">楼盘: </span>
          <span class="des-content">{{ data.houseName || '-' }}</span>
        </div>
        <div class="des-table-wrap">
          <span class="des-label">看房人: </span>
          <div class="des-content">
            <el-descriptions class="des-table" :column="2" border>
              <el-descriptions-item width="120px">
                <template #label>
                  <div class="cell-item">客源关系</div>
                </template>
                <div class="descriptions-item-value">{{ data.watcherRelationTypeName || '-' }}</div>
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">姓名</div>
                </template>
                {{ data.watcherName || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">性别</div>
                </template>
                {{ data.watcherSexName || '' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">客户电话</div>
                </template>
                {{ data.watcherTel || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">身份证号</div>
                </template>
                {{ data.watcherIdCard || '-' }}
              </el-descriptions-item>
            </el-descriptions>
            <div class="des">
              <span class="jy-font-gray">联系人: </span>
              <span class="des-content padding-left-10">{{ data.onSiteName }} {{ data.onSiteTel }}</span>
            </div>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">报备人: </span>
                <span class="des-content">{{ data.createByName || '-' }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">报备时间: </span>
                <span class="des-content">{{ data.createTime || '-' }}</span>
              </div>
            </div>
          </div>
        </div>
      </el-timeline-item>

      <!-- 商户受理样式 -->
      <el-timeline-item v-if="businessAcceptVisible" type="primary" size="large" :hollow="true">
        <!-- 已受理样式 -->
        <div v-if="businessAccept.acceptStatus === 2" class="timeline-wrap">
          <span class="sub-title jy-bg-green">已受理</span>
          <div>
            <div class="padding-b10">您的报备信息已受理，相关同事正在为您核验报备信息，请耐心等待。</div>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理人: </span>
                <span class="des-content">{{ businessAccept.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理时间: </span>
                <span class="des-content">{{ businessAccept.updateTime || '-' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 已拒绝样式 -->
        <div v-if="businessAccept.acceptStatus === 3">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-red">已拒绝</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理人: </span>
                <span class="des-content">{{ businessAccept.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">拒绝时间: </span>
                <span class="des-content">{{ businessAccept.updateTime || '-' }}</span>
              </div>
            </div>
          </div>
          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">拒绝原因: </span>
            <span class="des-content padding-left-10">{{ businessAccept.rejectionReason || '-' }}</span>
          </div>
        </div>
      </el-timeline-item>

      <!-- 新房平台受理样式 -->
      <el-timeline-item v-if="newHouseAcceptVisible" type="primary" size="large" :hollow="true">
        <!-- 已受理样式 -->
        <div v-if="newHouseAccept.acceptStatus === 2" class="timeline-wrap">
          <span class="sub-title jy-bg-green">已受理</span>
          <div>
            <div class="padding-b10">您的报备信息已受理，相关同事正在为您核验报备信息，请耐心等待。</div>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理人: </span>
                <span class="des-content">{{ businessAccept.updateByName || '-' }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理时间: </span>
                <span class="des-content">{{ businessAccept.updateTime || '-' }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- 已拒绝样式 -->
        <div v-if="newHouseAccept.acceptStatus === 3">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-red">已拒绝</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">受理人: </span>
                <span class="des-content">{{ businessAccept.updateByName || '-' }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">拒绝时间: </span>
                <span class="des-content">{{ businessAccept.updateTime || '-' }}</span>
              </div>
            </div>
          </div>
          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">拒绝原因: </span>
            <span class="des-content padding-left-10">{{ businessAccept.rejectionReason || '-' }}</span>
          </div>
        </div>
      </el-timeline-item>

      <!-- 商户审核样式 -->
      <el-timeline-item v-if="businessCheckVisible" type="primary" size="large" :hollow="true">
        <!-- 已驳回样式 -->
        <div v-if="businessCheck.checkStatus === 5">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-red">已驳回</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ businessCheck.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ businessCheck.updateTime }}</span>
              </div>
            </div>
          </div>
          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">驳回原因: </span>
            <span class="des-content padding-left-10">{{ businessCheck.rejectReason }}</span>
          </div>
        </div>

        <!-- 已通过样式 -->
        <div v-if="businessCheck.checkStatus === 3">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-green">已通过</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ businessCheck.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ businessCheck.updateTime }}</span>
              </div>
            </div>
          </div>

          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">注意事项: </span>
            <span class="des-content padding-left-10">{{ businessCheck.remark }}</span>
          </div>
          <div class="des-wrap label-width jy-align-start">
            <span class="des-label jy-font-gray">照片: </span>
            <div class="des-wrap jy-align-start image-gap">
              <ImageViewer :height="80" :width="140" :img-list="businessCheck?.remarkUrl?.map((e) => ({ url: e }))" />
            </div>
          </div>
        </div>
      </el-timeline-item>

      <!-- 新房平台审核样式 -->
      <el-timeline-item v-if="newHouseCheckVisible" type="primary" size="large" :hollow="true">
        <!-- 已驳回样式 -->
        <div v-if="newHouseCheck.checkStatus === 5">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-red">已驳回</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ newHouseCheck.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ newHouseCheck.updateTime }}</span>
              </div>
            </div>
          </div>
          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">驳回原因: </span>
            <span class="des-content padding-left-10">{{ newHouseCheck.rejectReason }}</span>
          </div>
        </div>

        <!-- 已通过样式 -->
        <div v-if="newHouseCheck.checkStatus === 3">
          <div class="timeline-wrap">
            <span class="sub-title jy-bg-green">已通过</span>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核人: </span>
                <span class="des-content">{{ newHouseCheck.updateByName }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">审核时间: </span>
                <span class="des-content">{{ newHouseCheck.updateTime }}</span>
              </div>
            </div>
          </div>

          <div class="des-wrap label-width">
            <span class="des-label jy-font-gray">注意事项: </span>
            <span class="des-content padding-left-10">{{ newHouseCheck.remark }}</span>
          </div>
          <div class="des-wrap label-width jy-align-start">
            <span class="des-label jy-font-gray">照片: </span>
            <div class="des-wrap jy-align-start image-gap">
              <el-image
                v-for="(url, index) in newHouseCheck?.remarkUrl"
                :key="index"
                style="width: 140px; padding-left: 10px"
                :src="url"
                fit="contain"
              />
            </div>
          </div>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
</template>

<style lang="scss" scoped>
.report-content {
  .title {
    font-size: 18px;
    font-weight: bold;
    line-height: 22px;
    padding-bottom: 10px;
  }

  .descriptions-item-value {
    width: 160px;
  }

  .des-wrap {
    min-width: 150px;
  }
  .timeline-wrap {
    display: flex;
    align-items: baseline;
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
  .padding-b10 {
    padding-bottom: 10px;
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

  .des-label {
    min-width: 70px;
  }
  .des-table-wrap {
    display: flex;
    padding-bottom: 10px;
    .des-label {
      width: 80px;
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
    padding-bottom: 10px;
  }
}
:deep(.el-timeline-item) {
  padding-bottom: 0;
}
</style>
