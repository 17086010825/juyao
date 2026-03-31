<!--
 * @Description: 新房 报备、到访、认购详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-03 09:48:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-27 09:02:37
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useNewHouseReportDetailDialog from '@/views/house/newHouse/reportAcceptance/hook/useNewHouseReportDetailDialog'
import ReportTimeLine from '@/views/customer/source/newHouse/component/ReportTimeLine.vue'
import VisitTimeLine from '@/views/customer/source/newHouse/component/VisitTimeLine.vue'
import SubscribeTimeLine from '@/views/customer/source/newHouse/component/SubscribeTimeLine.vue'
import SelectChannelModal from '@/views/house/newHouse/reportAcceptance/modal/SelectChannelModal/index.vue'
import ReportAttentionDialog from '@/views/house/newHouse/reportAcceptance/modal/ReportAttentionDialog.vue'
import useDialog from '@/hook/useDialog'
import RejectDialog from '@/components/Reject/RejectDialog.vue'

const { dialog, openDialog, closeDialog } = useDialog()
const {
  detailState,
  closeDetailDialog,
  getDetail,
  handleVisitVerifyConfirm,
  handleSubscriptionVerifyConfirm,
} = useNewHouseReportDetailDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 列表id
  id: {
    type: String,
    required: true,
  },
  // dialog title
  title: {
    type: String,
    required: true,
  },
  // 是否有操作
  hasOperator: {
    type: Boolean,
    default: false,
  },
  // reportAccept: 报备受理; reportVerify:报备审核 visitVerify:到访审核 subscriptionVerify:认购审核
  type: {
    type: String as PropType<
      'reportAccept' | 'reportVerify' | 'visitVerify' | 'subscriptionVerify'
    >,
    required: true,
  },
  // 版本号
  version: {
    type: Number,
    required: true,
  },
})

// 报备受理-选择渠道后回调
const handleSubmitSelectChannel = () => {
  closeDialog('selectChannelModal')
  emits('submit')
}

// 报备受理-拒绝回调
const handleSubmitReject = () => {
  closeDialog('rejectDialog')
  emits('submit')
}

// 报备审核-填写注意事项
const handleSubmitReportAttention = () => {
  closeDialog('reportAttentionDialog')
  emits('submit')
}

const init = () => {
  getDetail(props.id, props.type)
}

init()
</script>

<template>
  <div>
    <el-dialog
      :model-value="true"
      width="800px"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDetailDialog(emits)
        }
      "
    >
      <div class="content">
        <SubscribeTimeLine
          v-if="detailState.guestHouseTaskSubscription?.id"
          :data="detailState.guestHouseTaskSubscription"
        />
        <VisitTimeLine
          v-if="detailState.guestHouseTaskVisit?.id"
          :data="detailState.guestHouseTaskVisit"
        />
        <ReportTimeLine
          v-if="detailState.guestHouseTask?.id"
          :data="detailState.guestHouseTask"
        />
      </div>
      <template v-if="props.hasOperator" #footer>
        <!-- 报备受理 -->
        <div v-if="props.type === 'reportAccept'" class="dialog-footer">
          <el-button
            @click="
              openDialog('rejectDialog', {
                fetchFn: 'rejectNewHouseAccept',
                field: 'rejectionReason',
              })
            "
            >驳 回</el-button
          >
          <el-button
            type="primary"
            :loading="loading"
            @click="openDialog('selectChannelModal')"
            >通 过</el-button
          >
        </div>

        <!-- 报备审核 -->
        <div v-if="props.type === 'reportVerify'" class="dialog-footer">
          <el-button
            @click="
              openDialog('rejectDialog', {
                fetchFn: 'rejectNewHouseCheck',
                field: 'rejectReason',
              })
            "
            >驳 回</el-button
          >
          <el-button
            type="primary"
            :loading="loading"
            @click="openDialog('reportAttentionDialog')"
            >通 过</el-button
          >
        </div>

        <!-- 到访审核 -->
        <div v-if="props.type === 'visitVerify'" class="dialog-footer">
          <el-button
            @click="
              openDialog('rejectDialog', {
                fetchFn: 'rejectVisitVerify',
                field: 'rejectReason',
              })
            "
            >驳 回</el-button
          >
          <el-button
            type="primary"
            :loading="loading"
            @click="handleVisitVerifyConfirm(props.id, props.version, emits)"
            >通 过</el-button
          >
        </div>

        <!-- 认购审核 -->
        <div v-if="props.type === 'subscriptionVerify'" class="dialog-footer">
          <el-button
            @click="
              openDialog('rejectDialog', {
                fetchFn: 'rejectSubscriptionVerify',
                field: 'rejectReason',
              })
            "
            >驳 回</el-button
          >
          <el-button
            type="primary"
            :loading="loading"
            @click="
              handleSubscriptionVerifyConfirm(props.id, props.version, emits)
            "
            >通 过</el-button
          >
        </div>
      </template>
    </el-dialog>

    <!-- 驳回 -->
    <RejectDialog
      v-if="dialog['rejectDialog']"
      :fetch-fn="dialog.row.fetchFn"
      :field="dialog.row.field"
      :params="{
        id: props.id,
        [`${dialog.row.field}`]: '',
        version: props.version,
      }"
      :text-required="true"
      @close="closeDialog('rejectDialog')"
      @submit="handleSubmitReject"
    />

    <!-- 选择渠道 -->
    <SelectChannelModal
      v-if="dialog[`selectChannelModal`]"
      :id="props.id"
      :version="props.version"
      @close="closeDialog(`selectChannelModal`)"
      @submit="handleSubmitSelectChannel"
    />

    <!-- 报备审核-注意事项 -->
    <ReportAttentionDialog
      v-if="dialog[`reportAttentionDialog`]"
      :id="props.id"
      :version="props.version"
      @close="closeDialog(`reportAttentionDialog`)"
      @submit="handleSubmitReportAttention"
    />
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 0 !important;
}
</style>
