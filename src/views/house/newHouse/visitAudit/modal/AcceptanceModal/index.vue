<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-14 13:43:28
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElTimeline, ElTimelineItem } from 'element-plus'
import RejectModalVue from '@/components/Reject/RejectModal.vue'
import SelectChannelModalVue from '../SelectChannelModal/index.vue'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
})

const rejectModal = reactive({
  visible: false,
  title: '拒绝原因',
})

const selectChannelModal = reactive({
  visible: false,
  title: '选择渠道',
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({})

// 按钮提交loading
const submitLoading = ref(false)

// // modal form ref
// const modalFormRef = ref(null);

// const form = reactive(defaultParams());

// const rules = reactive({});

/**
 * @description: 受理
 * @return {*}
 */
const handleAccept = () => {
  selectChannelModal.visible = true
}

/**
 * @description: 拒绝
 * @return {*}
 */
const handleReject = () => {
  rejectModal.visible = true
}

// // modal被打开时执行
// watch(
//   () => props.visible,
//   () => {
//     if (props.visible) {
//       if (props.type === 'edit') {
//         Object.assign(form, props.data);
//       }
//     }
//   }
// );
</script>

<template>
  <el-dialog :model-value="visible" title="新房报备受理" destroy-on-close @close="emits('close')">
    <ElTimeline>
      <ElTimelineItem>
        <div>成交信息</div>
      </ElTimelineItem>

      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">签订合同</div>
          <div class="jy-flex-row secondaryText">
            <div>操作人：孙依依</div>
            <div style="margin-left: 12px">操作时间：2022-03-19 13:51:12</div>
          </div>
        </div>
      </ElTimelineItem>
    </ElTimeline>

    <ElTimeline>
      <ElTimelineItem>
        <div>认购信息</div>
        <div class="jy-flex-row mt12">
          <div class="label">认购人：</div>
          <div>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="客户关系">本人</el-descriptions-item>
              <el-descriptions-item label="姓名">李天泽</el-descriptions-item>
              <el-descriptions-item label="性别">男</el-descriptions-item>
              <el-descriptions-item label="客户电话">19987671782</el-descriptions-item>
              <el-descriptions-item label="身份证号">222401199910087651</el-descriptions-item>
            </el-descriptions>
          </div>
        </div>
        <div class="jy-flex-row mt12">
          <div class="label">认购信息：</div>
          <div>
            <el-descriptions :column="2" border>
              <el-descriptions-item label="客户关系">本人</el-descriptions-item>
              <el-descriptions-item label="姓名">李天泽</el-descriptions-item>
              <el-descriptions-item label="性别">男</el-descriptions-item>
              <el-descriptions-item label="客户电话">19987671782</el-descriptions-item>
              <el-descriptions-item label="身份证号">222401199910087651</el-descriptions-item>
            </el-descriptions>
            <div class="jy-flex-row mt6 secondaryText">
              <div>操作人：孙依依</div>
              <div style="margin-left: 12px">操作时间：2022-03-19 13:51:12</div>
            </div>
          </div>
        </div>
      </ElTimelineItem>
      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">审核通过</div>
          <div class="jy-flex-row secondaryText">
            <div>审核人：孙依依</div>
            <div style="margin-left: 12px">审核时间：2022-03-19 13:51:12</div>
          </div>
        </div>
      </ElTimelineItem>
      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">审核通过</div>
          <div class="jy-flex-row secondaryText">
            <div>审核人：孙依依</div>
            <div style="margin-left: 12px">审核时间：2022-03-19 13:51:12</div>
          </div>
        </div>
      </ElTimelineItem>
    </ElTimeline>

    <ElTimeline>
      <ElTimelineItem>
        <div>到访信息</div>
        <div class="jy-flex-row">
          <div class="label">到访时间</div>
          <div>2022-03-19 13:51:12</div>
        </div>
        <div class="jy-flex-row">
          <div class="label">到访凭证：</div>
          <div>
            <el-image
              src="https://ts1.cn.mm.bing.net/th?id=OIP-C.wc_dCG_KbIKZwMdtD3gL2QHaEt&w=254&h=165&c=8&rs=1&qlt=90&o=6&pid=3.1&rm=2"
              style="width: 150px; height: 100px; margin-right: 12px"
            />
            <div class="jy-flex-row mt6 secondaryText">
              <div>操作人：孙依依</div>
              <div style="margin-left: 12px">操作时间：2022-03-19 13:51:12</div>
            </div>
          </div>
        </div>
      </ElTimelineItem>

      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">审核通过</div>
          <div class="jy-flex-row secondaryText">
            <div>审核人：孙依依</div>
            <div style="margin-left: 12px">审核时间：2022-03-19 13:51:12</div>
          </div>
        </div>
      </ElTimelineItem>
      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">审核通过</div>
          <div class="jy-flex-row secondaryText">
            <div>审核人：孙依依</div>
            <div style="margin-left: 12px">审核时间：2022-03-19 13:51:12</div>
          </div>
        </div>
      </ElTimelineItem>
    </ElTimeline>

    <ElTimeline>
      <ElTimelineItem>
        <div>报备信息</div>
        <div>
          <div class="jy-flex-row mt12">
            <div class="label">客源：</div>
            <div>周晓霞 13398765678</div>
          </div>
          <div class="jy-flex-row mt12">
            <div class="label">楼盘：</div>
            <div>万科西域自古</div>
          </div>
          <div class="jy-flex-row mt12">
            <div class="label">看房人：</div>
            <div>
              <el-descriptions :column="2" border>
                <el-descriptions-item label="客户关系">本人</el-descriptions-item>
                <el-descriptions-item label="姓名">李天泽</el-descriptions-item>
                <el-descriptions-item label="性别">男</el-descriptions-item>
                <el-descriptions-item label="客户电话">19987671782</el-descriptions-item>
                <el-descriptions-item label="身份证号">222401199910087651</el-descriptions-item>
              </el-descriptions>
              <div class="mt12">联系人：孙依依 13309871625</div>
              <div class="jy-flex-row mt6 secondaryText">
                <div>报备人：孙依依</div>
                <div style="margin-left: 12px">受理时间：2022-03-19 13:51:12</div>
              </div>
            </div>
          </div>
        </div>
      </ElTimelineItem>

      <ElTimelineItem>
        <div class="jy-flex-row">
          <div class="label">已受理</div>
          <div>
            <div>您的报备信息已受理，相关同事正在为您核验报备信息，请耐心等待。</div>
            <div class="jy-flex-row secondaryText">
              <div>受理人：孙依依</div>
              <div style="margin-left: 12px">受理时间：2022-03-19 13:51:12</div>
            </div>
          </div>
        </div>
      </ElTimelineItem>
    </ElTimeline>

    <template #footer>
      <div class="dialog-footer">
        <el-button @click="handleReject">驳 回</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleAccept">通 过</el-button>
      </div>
    </template>
  </el-dialog>
  <RejectModalVue :visible="rejectModal.visible" :title="rejectModal.title" @close="rejectModal.visible = false" />
  <SelectChannelModalVue
    :visible="selectChannelModal.visible"
    :title="selectChannelModal.title"
    @close="selectChannelModal.visible = false"
  />
</template>

<style lang="scss" scoped>
.mt12 {
  margin-top: 12px;
}
.mt6 {
  margin-top: 6px;
}
.label {
  min-width: 75px;
  text-align: left;
}
.secondaryText {
  color: rgb(145, 145, 145);
}
:deep(.el-descriptions__label.el-descriptions__cell.is-bordered-label) {
  background-color: rgb(231, 231, 231);
}
</style>
