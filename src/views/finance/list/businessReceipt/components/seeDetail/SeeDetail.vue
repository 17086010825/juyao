<!--
 * @Description: 业务收款单查看详情
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-011 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-011 14:15:02
-->
<script setup lang="ts">
import BtnDotStatus from '@/components/BtnDotStatus/BtnDotStatus.vue'
import BillsCard from '@/components/Card/BillsCard.vue'
import { statusOptions, StatusList } from '@/views/finance/hook/useStatus'
import { vouchersSnapshotsSnapshotCollectionDetail } from '@/api/finance/list'

const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close'])

const state = reactive({
  status: [],
  collectionSnapshot: {
    details: [],
  },
})
function onClose() {
  emits('close')
}

function onComplete() {
  emits('close')
}

~(async () => {
  const res: any = await vouchersSnapshotsSnapshotCollectionDetail(props.row)
  Object.assign(state, res.data)
})()
</script>
<template>
  <div>
    <el-dialog
      width="1200"
      title="业务收款单"
      :model-value="true"
      :before-close="onClose"
    >
      <template #header>
        <header class="header flex justify-between pl-46px pt-14px pr-40px">
          <div class="title flex">
            <div class="mr-15px">业务收款单</div>
            <BtnDotStatus
              :status="state.collectionSnapshot.voucherStatus"
              :options="statusOptions"
              >{{ state.collectionSnapshot.voucherStatusName }}</BtnDotStatus
            >
          </div>
        </header>
      </template>
      <section class="process ml-20px">
        <div class="process-bar"><div /></div>
        <StatusList :statusList="state.status" />
        <!-- <div
          v-for="item in process"
          :key="process.indexOf(item)"
          class="process-item"
        >
          <CheckDot Status
            class="mr-20px"
            :status="item.status"
            :options="{ 1: 'complete', 0: 'destroy', 2: 'fail', 3: 'complete' }"
            >已通过</CheckDotStatus
          >
          <template v-if="[1, 0].includes(item.status)">
            <div class="label">审核人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">审核时间：</div>
            <div class="value">{{ item.date }}</div>
          </template>
          <template v-if="[2].includes(item.status)">
            <div class="label">审核人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">审核时间：</div>
            <div class="value">{{ item.date }}</div>
            <div class="reject">
              <div class="label">驳回原因：</div>
              <div class="value">{{ item.rejectReason }}</div>
            </div>
          </template>
          <template v-if="[3].includes(item.status)">
            <div class="label">制单人：</div>
            <div class="value">{{ item.checkName }}</div>
            <div class="label">制单时间：</div>
            <div class="value">{{ item.date }}</div>
          </template>
        </div> -->
      </section>
      <section class="mt-30px">
        <BillsCard
          :sub-title="`合计:${state.collectionSnapshot.totalAmount ?? '-'}元`"
          :title="`单据编号：${state.collectionSnapshot.voucherCode}`"
        >
          <template #default="{ headerStyle }">
            <div class="p-24px">
              <el-table
                :header-cell-style="headerStyle"
                border
                :data="state.collectionSnapshot.details ?? []"
              >
                <el-table-column prop="projectTypeName" label="项目类型" />
                <el-table-column prop="projectDetailName" label="项目明细" />
                <el-table-column prop="receivableAmount" label="应收金额(元)" />
                <el-table-column prop="receivedAmount" label="已收金额(元)" />
                <el-table-column prop="collectionAmount" label="待收金额(元)" />
                <el-table-column prop="amount" label="收款金额(元)" />
              </el-table>
              <el-row class="p-24px">
                <el-col class="flex" :span="8">
                  <el-form-item label="交款人姓名：">
                    <div class="value">{{ state.collectionSnapshot.name }}</div>
                  </el-form-item>
                </el-col>
                <el-col class="flex" :span="8">
                  <el-form-item label="结算方式：">
                    <div class="value">
                      {{ state.collectionSnapshot.collectPayMethodName }}
                    </div>
                  </el-form-item>
                </el-col>
                <el-col :span="8" class="flex">
                  <el-form-item label="流水号：">
                    <div class="value">
                      {{ state.collectionSnapshot.voucherWater }}
                    </div>
                  </el-form-item>
                </el-col>
                <el-form-item label="备注：">
                  <div class="value mb-15px">
                    {{ state.collectionSnapshot.remark }}
                  </div>
                </el-form-item>
              </el-row>
            </div>
          </template>
        </BillsCard>
      </section>
    </el-dialog>
  </div>
</template>

<style scoped lang="scss">
.header {
  padding-bottom: 20px;
  border-bottom: 1px solid #dbdee9;
  .title {
    font-size: 20px;
    font-family: PingFangSC-Medium, PingFang SC;
    font-weight: 500;
    color: #333333;
  }
}
.process {
  display: flex;
  flex-direction: column;
  gap: 30px;
  grid-gap: 30px;
  position: relative;
  &-bar {
    position: absolute;
    padding: 18px 8px;
    top: 0;
    left: 0;
    height: 100%;

    > div {
      width: 1px;
      height: 100%;
      background-color: #dbdee9;
    }
  }
  .process-item {
    display: flex;
    flex-wrap: wrap;
    .reject {
      margin-left: 111px;
      margin-top: 7px;
      display: flex;
    }
    .label {
      flex-shrink: 0;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #989ea6;
      line-height: 22px;
    }
    .value {
      margin-right: 32px;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #1f2329;
      line-height: 22px;
    }
  }
}
.remark {
  display: flex;
  margin: 0 24px;
  .label {
    flex-shrink: 0;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #989ea6;
    line-height: 22px;
  }
}
.card-desc {
  display: flex;
  font-size: 14px;
  .title {
    font-weight: 600;
    color: #1f2329;
  }
  .label {
    color: #989ea6;
    margin-left: 54px;
  }
  .value {
    color: #1f2329;
  }
}
.table-header {
  margin: 24px 24px 0 24px;
  height: 50px;
  border: 1px solid #dbdee9;
  padding: 15px;
  font-size: 16px;
  font-weight: 500;
  color: #252525;
}
.section-title {
  display: flex;
  font-size: 20px;
  font-weight: 500;
  color: #252525;
  align-items: center;
  &-sub {
    font-size: 14px;
    color: #1f2329;
    > span {
      color: #f39700;
      font-size: 18px;
      font-weight: 700;
    }
  }
  .primary {
    color: #3370ff;
  }
}

.label {
  color: #989ea6;
}
.value {
  color: #1f2329;
}
:deep(.el-form-item) {
  margin: 0;
  .el-form-item__label {
    color: #989ea6;
  }
}
</style>
