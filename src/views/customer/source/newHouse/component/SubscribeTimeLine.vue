<!--
 * @Description: 认购时间线
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-17 13:52:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-15 09:30:42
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

// 商户端审核
const businessCheckList = computed(() => {
  return props.data?.businessCheckList || []
})

// 新房平台审核
const newHouseCheckList = computed(() => {
  return props.data?.newHouseCheckList || []
})

// 展示商户端审核时间线（待审核状态不展示）
const businessCheckListVisible = computed(() => {
  const businessCheckList = props.data?.businessCheckList || []
  return businessCheckList.some((v) => v.checkStatus !== 2)
})

// 展示新房平台端审核时间线（待审核状态不展示）
const newHouseCheckListVisible = computed(() => {
  const newHouseCheckList = props.data?.newHouseCheckList || []
  return newHouseCheckList.some((v) => v.checkStatus !== 2)
})

// 佣金规则信息
const commissionRuleData = computed(() => {
  return props.data?.houseNewsCommissionRuleCompanyVO || {}
})
</script>

<template>
  <div class="subscribe-content">
    <el-timeline>
      <el-timeline-item type="primary" size="large" :hollow="true">
        <div class="title">认购信息</div>
        <div class="des-table-wrap">
          <span class="des-label">认购人: </span>
          <div class="des-content">
            <el-descriptions class="des-table" :column="2" border>
              <el-descriptions-item width="120px">
                <template #label>
                  <div class="cell-item">姓名</div>
                </template>
                <div class="descriptions-item-value">{{ data.guestName }}</div>
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">性别</div>
                </template>
                {{ data.guestSexName || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">电话</div>
                </template>
                {{ data.guestTel || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">身份证号</div>
                </template>
                {{ data.guestIdCard || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">联系地址</div>
                </template>
                {{ data.guestAddress || '-' }}
              </el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
        <div class="des-table-wrap">
          <span class="des-label">认购信息: </span>
          <div class="des-content">
            <el-descriptions :column="2" border>
              <el-descriptions-item width="120px">
                <template #label>
                  <div class="cell-item">成交房号</div>
                </template>
                <div class="descriptions-item-value">
                  {{ data.tungNo || '-' }}栋 {{ data.tungUnit || '-' }}单元{{ data.houseNo || '-' }}室
                </div>
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">户型</div>
                </template>
                {{ data.houseType }}
                {{ data.numBedroom || '-' }}室{{ data.numLivingRoom || '-' }}厅{{ data.numKitchen || '-' }}厨{{
                  data.numRestRoom || '-'
                }}卫
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">成交面积</div>
                </template>
                {{ data.area || '-' }}㎡
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">认购单价</div>
                </template>
                {{ data.price || '-' }}元/㎡
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">成交总价</div>
                </template>
                {{ data.totalPrice || '-' }}元
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">付款方式</div>
                </template>
                {{ data.payTypeName || '-' }}
              </el-descriptions-item>
              <el-descriptions-item>
                <template #label>
                  <div class="cell-item">认购定金</div>
                </template>
                {{ data.depositPrice || '-' }}元
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="佣金规则" width="120px">
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">合作方: </span>
                  <span class="des-content">{{ commissionRuleData?.platformName || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">佣金类型: </span>
                  <span class="des-content">{{ commissionRuleData?.commissionTypeName || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">门店佣金: </span>
                  <span class="des-content">{{ commissionRuleData?.shopCommissionAmount || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">税点: </span>
                  <span class="des-content">{{ commissionRuleData?.commissionTaxPoint || '-' }}%</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">开始时间: </span>
                  <span class="des-content">{{ commissionRuleData?.startDate || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">截止时间: </span>
                  <span class="des-content">{{ commissionRuleData?.endDate || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">结佣方式: </span>
                  <span class="des-content">{{ commissionRuleData?.settlementModeName || '-' }}</span>
                </div>
                <div class="des-wrap padding-b4">
                  <span class="des-label jy-font-gray">备注信息: </span>
                  <span class="des-content">{{ commissionRuleData?.remarks || '-' }}</span>
                </div>
              </el-descriptions-item>
            </el-descriptions>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="补充说明" width="120px">{{ data.remark || '-' }}</el-descriptions-item>
            </el-descriptions>
            <el-descriptions class="des-table" :column="2" border>
              <el-descriptions-item label="认购单" width="120px">
                <div class="des-wrap jy-align-start image-gap">
                  <ImageViewer :height="80" :width="140" :img-list="data?.subscriptionUrl.map((e) => ({ url: e }))" />
                </div>
              </el-descriptions-item>
            </el-descriptions>
            <div class="des-flex des-gap">
              <div class="des-wrap">
                <span class="des-label jy-font-gray">操作人: </span>
                <span class="des-content">{{ data.updateByName || '-' }}</span>
              </div>
              <div class="des-wrap">
                <span class="des-label jy-font-gray">操作时间: </span>
                <span class="des-content">{{ data.updateTime || '-' }}</span>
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
                  <span class="des-content">{{ item.updateByName }}</span>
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
                  <span class="des-content">{{ item.updateByName }}</span>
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
.subscribe-content {
  .title {
    font-size: 18px;
    font-weight: bold;
    line-height: 22px;
    padding-bottom: 10px;
  }
  .des-wrap {
    min-width: 150px;
  }
  .padding-b4 {
    padding-bottom: 4px;
  }
  .descriptions-item-value {
    width: 160px;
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
    margin-left: 80px;
    padding-bottom: 15px;
  }
  .padding-left-10 {
    padding-left: 10px;
  }

  .des {
    font-size: 15px;
    padding-bottom: 10px;
    .des-label {
      min-width: 80px;
      display: inline-block;
    }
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
