<!--
 * @Description: 查看合作详情
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 15:56:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:50:10
-->
<script setup lang="ts">
import { isLoading as loading } from '@/utils/http'
import useDialog from '@/hook/useDialog'
import TextItem from '@/components/TextItem/TextItem.vue'
import useCooperateDetailDialog from '@/views/customer/cooperate/hook/useCooperateDetailDialog'
import InviteSelectDialog from '@/views/customer/cooperate/dialog/InviteSelectDialog.vue'

const { dialog, openDialog, closeDialog, handleDialogSubmit } = useDialog()
const { cooperateDetailDialog, closeCooperateDetailDialog, getAcceptCooperateInfo, getInitiatedCooperateInfo } =
  useCooperateDetailDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 合作客id
  cooperateId: {
    type: String,
    required: true,
  },
  // 发起的or合作的
  type: {
    type: String as PropType<'initiated' | 'accepted'>,
    required: true,
  },
  // 是否展示邀请人详情
  showInviteDetail: {
    type: Boolean,
    default: false,
  },
})

const handleSubmitInviteSelectDialog = () => {
  closeDialog('inviteSelectDialog')
  init()
}

// 基础信息
const basicData = computed(() => {
  return cooperateDetailDialog.basicData || {}
})

// 需求列表
const demandList = computed(() => {
  return cooperateDetailDialog.basicData?.details ?? []
})

// 合作人列表
const cooperateList = computed(() => {
  return cooperateDetailDialog.basicData?.receiverDetails ?? []
})

const init = () => {
  if (props.type === 'initiated') {
    getInitiatedCooperateInfo(props.cooperateId, 0)
  } else {
    getAcceptCooperateInfo(props.cooperateId)
  }
}
init()
</script>

<template>
  <div class="cooperate-detail-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="合作详情"
      top="10vh"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeCooperateDetailDialog(emits)
        }
      "
    >
      <div class="content">
        <div class="user-title">{{ basicData.guestName || '-' }}</div>
        <!-- 我接受的 -->
        <template v-if="type === 'accepted'">
          <el-descriptions class="des-table" :column="2" border>
            <el-descriptions-item width="120px">
              <template #label>
                <div class="cell-item">发起人</div>
              </template>
              {{ basicData.publisherBrokerIdName || '-' }}
            </el-descriptions-item>
            <el-descriptions-item width="120px">
              <template #label>
                <div class="cell-item">自留业绩比例</div>
              </template>
              {{ basicData.achievementRatioName || '-' }}
            </el-descriptions-item>
            <el-descriptions-item width="120px">
              <template #label>
                <div class="cell-item">接受时间</div>
              </template>
              {{ basicData.receiverTime || '-' }}
            </el-descriptions-item>
            <el-descriptions-item>
              <template #label>
                <div class="cell-item">邀请对象</div>
              </template>
              {{ basicData.receiverTypeName || '-' }}
            </el-descriptions-item>
            <el-descriptions-item>
              <template #label>
                <div class="cell-item">邀请留言</div>
              </template>
              {{ basicData.remark || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </template>

        <!-- 我发起的 -->
        <template v-else>
          <el-descriptions class="des-table" :column="2" border>
            <el-descriptions-item width="120px">
              <template #label>
                <div class="cell-item">自留业绩比例</div>
              </template>
              {{ basicData.achievementRatioName || '-' }}
            </el-descriptions-item>
            <el-descriptions-item width="120px">
              <template #label>
                <div class="cell-item">发起时间</div>
              </template>
              {{ basicData.publisherTime || '-' }}
            </el-descriptions-item>
            <el-descriptions-item>
              <template #label>
                <div class="cell-item">邀请留言</div>
              </template>
              {{ basicData.remark || '-' }}
            </el-descriptions-item>
          </el-descriptions>
        </template>

        <TitleBar>
          <template #title>需求进展</template>
        </TitleBar>
        <div class="demand-list">
          <div v-for="(item, index) in demandList" :key="index" class="demand-item">
            <div class="demand-title">
              <div class="demand-sub-title">
                <span>{{ item.demandTypeName || '-' }}：</span>
                <span>{{ item.demandDetails }}</span>
              </div>
              <div :class="item.demandStatus === 1 ? 'jy-bg-green' : 'jy-bg-red'">
                {{ item.demandStatusName || '-' }}
              </div>
            </div>
            <!-- 我接受的 -->
            <template v-if="type === 'accepted'">
              <!-- 已成交 -->
              <div v-if="item.demandStatus === 1" class="demand-des">
                <text-item label="获得业绩">{{ item.traderReceiverPrice || '-' }}</text-item>
                <text-item label="发放条件">{{ item.traderIsGrant || '-' }}</text-item>
                <text-item label="发放日期">{{ item.traderGrantDate || '-' }}</text-item>
              </div>
              <!-- 维护中 -->
              <div v-if="item.demandStatus === 0" class="demand-des">
                <text-item label="维护情况">{{ item.maintenanceName || '-' }}</text-item>
              </div>
            </template>

            <!-- 我发起的-->
            <template v-else>
              <!--已成交展 -->
              <div v-if="item.demandStatus === 1" class="demand-des">
                <text-item label="成交人">{{ item.traderDealUserName || '-' }}</text-item>
                <text-item label="获得业绩">{{ item.achievementRatioName || '-' }}</text-item>
              </div>
              <div v-if="item.demandStatus === 1" class="demand-des">
                <text-item label="发放条件">{{ item.traderIsGrant || '-' }}</text-item>
                <text-item label="发放日期">{{ item.traderGrantDate || '' }}</text-item>
              </div>
            </template>
          </div>
        </div>
        <!-- 仅我发起的展示邀请人详情 -->
        <template v-if="props.showInviteDetail">
          <TitleBar>
            <template #title>
              <div>
                <span
                  >指定<span class="num">{{ basicData.deptNum || '-' }}</span
                  >个部门</span
                >,
                <span
                  >共<span class="num">{{ basicData.brokerNum || '-' }}</span
                  >人</span
                >
                <span
                  >( <span class="num">{{ basicData.acceptCounts }}</span
                  >人接受/ <span class="num">{{ basicData.refuseCounts }}</span
                  >人拒绝/ <span class="num">{{ basicData.unDealCounts }}</span
                  >人未处理/ <span class="num">{{ basicData.overTimeCounts }}</span
                  >人超时 )</span
                >
              </div>
            </template>
            <template #right
              ><el-button type="primary" link @click="openDialog('inviteSelectDialog')">继续邀请</el-button></template
            >
          </TitleBar>
          <div class="cooperate-box">
            <div class="cooperate-content">
              <el-table ref="tableRef" border row-key="id" :data="cooperateList" :max-height="400">
                <el-table-column prop="receiverBrokerIdName" label="合作人" min-width="160">
                  <template #default="{ row }">
                    <div class="receiver-info">
                      <span class="receiver-info-name">{{ row.receiverBrokerIdName || '-' }}</span>
                      <span class="receiver-info-sex">{{ row.userSexName || '-' }}</span>
                      <span class="receiver-info-phone">{{ row.userPhone || '-' }}</span>
                    </div>
                  </template>
                </el-table-column>
                <el-table-column prop="deptIdName" label="所属部门" min-width="120" />
                <el-table-column prop="statusName" label="接收情况" min-width="80" />
                <el-table-column v-slot="{ row }" prop="receiverTime" label="时间" min-width="100">{{
                  row.receiverTime || '-'
                }}</el-table-column>
              </el-table>
            </div>
          </div>
        </template>
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeCooperateDetailDialog(emits)">关闭</el-button>
        </span>
      </template>
    </el-dialog>

    <!-- 继续邀请合作客 -->
    <InviteSelectDialog
      v-if="dialog['inviteSelectDialog']"
      :cooperate-id="cooperateId"
      :version="basicData.version"
      :invite-type="basicData.receiverType === 1 ? 'person' : 'department'"
      @close="closeDialog('inviteSelectDialog')"
      @submit="handleSubmitInviteSelectDialog"
    />
  </div>
</template>

<style lang="scss" scoped>
.cooperate-detail-dialog {
  .content {
    .user-title {
      font-size: 16px;
      font-weight: bold;
      padding-bottom: 6px;
    }
    .des-table {
      padding-bottom: 10px;
    }
    .demand-list {
      background: #f5f7fa;
      padding: 10px 10px;
      margin-bottom: 10px;
      .demand-item {
        border-bottom: 1px solid #d9dce1;
        padding-bottom: 10px;
        margin-bottom: 10px;
        &:last-child {
          border-bottom: none;
          padding-bottom: 0px;
          margin-bottom: 0;
        }
        .demand-title {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-bottom: 10px;
          .demand-sub-title {
            display: flex;
            align-items: center;
            font-weight: bold;
          }
        }
        .demand-des {
          display: flex;
        }
      }
    }

    .num {
      font-size: 16px;
      font-weight: bold;
    }
  }
  .receiver-info {
    display: flex;
    gap: 10px;
    align-items: center;
    .receiver-info-name {
      min-width: 80px;
    }
    .receiver-info-sex {
      min-width: 30px;
    }
    .receiver-info-phone {
      min-width: 100px;
    }
  }
  :deep(.el-dialog__body) {
    padding-top: 0;
  }
}
</style>
