<!--
 * @Author: bowen
 * @Date: 2023-02-03 14:35:52
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 20:04:55
 * @Description: 贷款信息
-->
<script setup lang="ts">
import TitleBarVue from '@/components/TitleBar/index.vue'
import AddLoanModalVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/LoanInformation/components/AddLoanModal.vue'
import LoanRequestModalVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/LoanInformation/components/LoanRequestModal.vue'

import AddLoanInfoModalVue from '@/views/trade/secondHandHouseTrade/detail/components/BaseInfo/components/LoanInformation/components/AddLoanInfoModal.vue'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'

import { useLoanStore } from '@/views/trade/secondHandHouseTrade/detail/store/useLoanStore'
const infoStore = useInfoStore()
const loanStore = useLoanStore()

const activities = [
  {
    content: 'Custom icon',
    timestamp: '2018-04-12 20:46',
    size: 'large',
    type: 'primary',
  },
  {
    content: 'Custom color',
    timestamp: '2018-04-03 20:46',
    color: '#0bbd87',
  },
  {
    content: 'Custom size',
    timestamp: '2018-04-03 20:46',
    size: 'large',
  },
  {
    content: 'Custom hollow',
    timestamp: '2018-04-03 20:46',
    type: 'primary',
    hollow: true,
  },
  {
    content: 'Default node',
    timestamp: '2018-04-03 20:46',
  },
]

const AddLoanModal = reactive({
  visible: false,
  title: '新增贷款',
})
const LoanRequestModal = reactive({
  visible: false,
  title: '贷款申请',
})
const AddLoanInfoModal = reactive({
  visible: false,
  title: '上传资料贷款',
})
watchEffect(() => {
  if (infoStore.primaryId) {
    loanStore.dealId = infoStore.primaryId
    loanStore.getInfo()
  }
})
</script>

<template>
  <!-- TODO: 未对接 -->
  <TitleBarVue :margin-bottom="0">
    <template #title>贷款信息</template>
    <template #right>
      <div>
        <el-button
          type="primary"
          link
          @click="
            () => {
              AddLoanModal.visible = true
            }
          "
          >新增</el-button
        >
        <el-button
          type="primary"
          link
          @click="
            () => {
              LoanRequestModal.visible = true
            }
          "
          >贷款申请</el-button
        >
        <el-button
          type="primary"
          link
          @click="
            () => {
              AddLoanInfoModal.visible = true
            }
          "
          >上传贷款资料</el-button
        >
      </div>
    </template>
  </TitleBarVue>
  <div class="area_content">
    <el-row class="info_item">
      <el-col :span="8" class="jy-flex-row">
        <div class="key">主贷人姓名:</div>
        <div class="value">{{ loanStore.info.name }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">贷款类型:</div>
        <div class="value">{{ loanStore.info.loanType }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">贷款银行:</div>
        <div class="value">{{ loanStore.info.loanBankName }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">贷款总额:</div>
        <div class="value">{{ loanStore.info.loanAmount }}</div>
      </el-col>
      <el-col :span="8" class="jy-flex-row">
        <div class="key">贷款年限:</div>
        <div class="value">{{ loanStore.info.loanYear }}</div>
      </el-col>
    </el-row>
    <!-- TODO:需要等贷款申请的接口出来后 再出接口 -->
    <el-timeline class="timeline" style="margin-top: 32px">
      <el-timeline-item
        v-for="(activity, index) in activities"
        :key="index"
        type="primary"
        color="#fff"
        size="normal"
        hollow
        :timestamp="activity.timestamp"
      >
        <div>
          <div class="timeline_title">
            {{ activity.content }}
          </div>

          <div class="timeline_content">受理中：面签已完成，但未上报到审批流程面</div>
        </div>
      </el-timeline-item>
    </el-timeline>
  </div>
  <AddLoanModalVue :visible="AddLoanModal.visible" :title="AddLoanModal.title" @close="AddLoanModal.visible = false" />
  <LoanRequestModalVue
    :visible="LoanRequestModal.visible"
    :title="LoanRequestModal.title"
    @close="LoanRequestModal.visible = false"
  />

  <AddLoanInfoModalVue
    :visible="AddLoanInfoModal.visible"
    :title="AddLoanInfoModal.title"
    @close="AddLoanInfoModal.visible = false"
  />
</template>

<style lang="scss" scoped>
.area_content {
  padding: 24px 22px;
  .info_item {
    font-size: 14px;
    font-weight: 400;
    color: #1f2329;
    .key {
      font-size: 14px;
      font-weight: 400;
      color: #989ea6;
      margin-bottom: 12px;
    }
    .value {
      font-size: 14px;
      font-weight: 400;
      color: #1f2329;
      margin-left: 14px;
      margin-bottom: 12px;
    }
    .link {
      margin-left: 16px;
    }
  }
  .timeline {
    margin-left: 200px;
    :deep(.el-timeline-item__node--primary) {
      border-color: #3370ff;
    }
    :deep(.el-timeline-item__timestamp) {
      position: absolute;
      left: -128px;
      top: -4px;
      font-size: 14px;
      font-weight: 400;
      color: #3370ff;
    }
    .timeline_title {
      font-size: 14px;
      font-weight: 600;
      color: #3370ff;
    }
    .timeline_name {
      font-size: 14px;
      font-weight: 600;
      color: #1f2329;
      margin-left: 13px;
    }
    .timeline_dep {
      font-size: 12px;
      font-weight: 600;
      color: #989ea6;
      margin-left: 8px;
    }

    .timeline_content {
      font-size: 14px;
      font-weight: 400;
      color: #989ea6;
      margin-top: 8px;
    }
  }
}
</style>
