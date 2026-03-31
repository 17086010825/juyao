<!--
 * @Description: 报备规则dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-15 15:54:06
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-01 10:34:00
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useReportRuleDialog from '@/views/customer/source/management/hook/useReportRuleDialog'

const { ruleData, getNewHouseRecordRule, getNewHouseRule, closeReportRuleDialog } = useReportRuleDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  // 报备-新房房源id
  houseId: {
    type: String,
    default: null,
  },
  // 新房业务记录id
  recordId: {
    type: String,
    default: null,
  },
})

const init = async () => {
  // 报备-查看新房报备规则
  if (props.houseId) {
    getNewHouseRule(props.houseId)
  }

  // 新房业务记录-查看报备规则
  if (props.recordId) {
    getNewHouseRecordRule(props.recordId)
  }
}

init()
</script>

<template>
  <div v-loading="loading" class="report-rule-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="查看规则"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeReportRuleDialog(emits)
        }
      "
    >
      <div class="rule-box">
        <div class="title">报备要求</div>
        <div class="content">{{ ruleData?.reportRequirement || '-' }}</div>
      </div>
      <div class="rule-box">
        <div class="title">案场接待时间</div>
        <div class="content">{{ ruleData?.receptionStartTime || '' }} - {{ ruleData?.receptionEndTime || '' }}</div>
      </div>
      <div class="rule-box">
        <div class="title">接待流程</div>
        <div class="content">{{ ruleData?.receptionProcess || '-' }}</div>
      </div>
      <div class="rule-box">
        <div class="title">复访规则</div>
        <div class="content">{{ ruleData?.revisitPrinciple || '-' }}</div>
      </div>
      <div class="rule-box bottom">
        <div class="title">判客规则</div>
        <div class="content">{{ ruleData?.judgeRule || '-' }}</div>
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.rule-box {
  padding-bottom: 10px;
  .title {
    color: #989ea6;
    padding-bottom: 6px;
    font-weight: bold;
  }
  .content {
    font-size: 14px;
  }
}
.rule-box.bottom {
  padding-bottom: 20px;
}
</style>
