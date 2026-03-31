<!--
 * @Description: 新房业务记录-查看详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-16 10:38:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-14 08:51:15
-->
<script setup lang="ts">
import ReportTimeLine from '@/views/customer/source/newHouse/component/ReportTimeLine.vue'
import VisitTimeLine from '@/views/customer/source/newHouse/component/VisitTimeLine.vue'
import SubscribeTimeLine from '@/views/customer/source/newHouse/component/SubscribeTimeLine.vue'
import { isLoading as loading } from '@/utils/http'
import useHistoryDetailDialog from '@/views/customer/source/newHouse/hook/useHistoryDetailDialog'

const { historyDetailDialog, closeHistoryDetailDialog, getDetail } = useHistoryDetailDialog()
const emits = defineEmits(['close'])
const props = defineProps({
  // 业务id
  id: {
    type: String,
    required: true,
  },
})

const reportData = computed(() => {
  return historyDetailDialog.reportData
})

const visitData = computed(() => {
  return historyDetailDialog.visitData
})

const subscribeData = computed(() => {
  return historyDetailDialog.subscribeData
})

const init = () => {
  getDetail(props.id)
}

init()
</script>

<template>
  <div v-loading="loading" class="history-detail-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="800px"
      title="业务详情"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeHistoryDetailDialog(emits)
        }
      "
    >
      <div class="content">
        <SubscribeTimeLine v-if="subscribeData.id" :data="subscribeData" />
        <VisitTimeLine v-if="visitData.id" :data="visitData" />
        <ReportTimeLine v-if="reportData.id" :data="reportData" />
      </div>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.history-detail-dialog {
  .content {
    padding-left: 20px;
  }
}
:deep(.el-dialog__body) {
  padding-top: 0 !important;
}
</style>
