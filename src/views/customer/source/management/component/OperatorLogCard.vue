<!--
 * @Description: 客源操作日志Card
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 14:54:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:02:25
-->
<script setup lang="ts">
import useDialog from '@/hook/useDialog'
import { PERM } from '@/directives/permission/Perm'
import OperatorLogDialog from '@/views/customer/source/management/dialog/OperatorLogDialog.vue'
import { useDetailStore } from '@/views/customer/source/management/store/useDetailStore'

const emits = defineEmits(['close', 'submit'])
const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { detailState, getCustomerLog } = useDetailStore()
const props = defineProps({
  guestId: {
    type: String,
    required: true,
  },
})

const init = async () => {
  getCustomerLog(props.guestId)
}

init()

// 按钮权限
const butPerm = computed(() => {
  return detailState.guestInfo?.butPcPerm || []
})

// 日志列表
const logList = computed(() => {
  return detailState.logList || []
})
</script>

<template>
  <div class="operator-log-card">
    <TitleBar>
      <template #title>操作日志</template>
      <template #right
        ><el-button v-auth="[butPerm, PERM.see_log]" type="primary" link @click="openDialog('operatorLogDialog')"
          >查看更多</el-button
        ></template
      >
    </TitleBar>
    <div class="content">
      <div v-for="(item, index) in logList" :key="index" class="content-item">
        <div class="title-wrap">
          <span class="title">【{{ item.businessModule || '-' }}】</span>
          <span class="sub-title" v-html="item.content" />
        </div>
        <div class="line-box">
          <div class="time-user">{{ item.operationUser || '-' }}</div>
          <div class="time-line">{{ item.operationTime || '-' }}</div>
        </div>
      </div>
    </div>

    <!-- 操作日志 -->
    <OperatorLogDialog
      v-if="dialog['operatorLogDialog']"
      :guest-id="props.guestId"
      @close="closeDialog('operatorLogDialog')"
      @submit="handleDialogSubmit('operatorLogDialog', emits)"
    />
  </div>
</template>

<style lang="scss" scoped>
.operator-log-card {
  height: 200px;

  .content {
    padding: 0 20px;

    .content-item {
      padding-bottom: 10px;

      .title-wrap {
        display: flex;
        align-items: center;

        .title {
          font-weight: bold;
        }

        .sub-title {
          display: inline-block;
          width: calc(100% - 100px);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
      }

      .line-box {
        display: flex;
        align-items: center;

        .time-user {
          color: #b6babf;
          padding-left: 20px;
        }

        .time-line {
          color: #b6babf;
          padding-left: 20px;
        }
      }
    }
  }
}
</style>
