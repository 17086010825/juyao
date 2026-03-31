<!--
 * @Description: 定金保管单查看详情
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-011 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-23 13:05:28
-->
<script setup lang="ts">
import BtnDotStatus from '@/components/BtnDotStatus/BtnDotStatus.vue'
import BillsCard from '@/components/Card/BillsCard.vue'
import { statusOptions, StatusList } from '@/views/finance/hook/useStatus'
import { snapshotDepositDetail } from '@/api/finance/list'

const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close'])

const state = reactive({
  status: [],
  depositSnapshotVO: {},
})
function onClose() {
  emits('close')
}

~(async () => {
  const res: any = await snapshotDepositDetail(props.row)
  Object.assign(state, res.data)
})()
</script>
<template>
  <div>
    <el-dialog
      width="1200"
      title="定金保管单"
      :model-value="true"
      :before-close="onClose"
    >
      <template #header>
        <header class="header flex justify-between pl-46px pt-14px pr-40px">
          <div class="title flex">
            <div class="mr-15px">定金保管单</div>
            <BtnDotStatus
              :status="state.depositSnapshotVO.voucherStatus"
              :options="statusOptions"
              >{{ state.depositSnapshotVO.voucherStatusName }}</BtnDotStatus
            >
          </div>
        </header>
      </template>
      <section class="process ml-20px">
        <div class="process-bar"><div /></div>

        <StatusList :statusList="state.status" />
      </section>
      <section class="mt-30px">
        <BillsCard
          :sub-title="`定金金额:${state.depositSnapshotVO.depositAmount}元`"
          :title="`单据编号：${state.depositSnapshotVO.voucherCode}`"
        >
          <template #default>
            <div class="p-24px">
              <el-row class="p-24px">
                <el-col class="flex" :span="8">
                  <el-form-item label="交款人姓名：">
                    <div class="value">{{ state.depositSnapshotVO.name }}</div>
                  </el-form-item>
                </el-col>
                <el-col class="flex" :span="8">
                  <el-form-item label="结算方式：">
                    <div class="value">
                      {{ state.depositSnapshotVO.collectPayMethodName }}
                    </div>
                  </el-form-item>
                </el-col>
                <el-col :span="8" class="flex">
                  <el-form-item label="流水号：">
                    <div class="value">
                      {{ state.depositSnapshotVO.voucherWater }}
                    </div>
                  </el-form-item>
                </el-col>
                <el-form-item label="备注：">
                  <div class="value mb-15px">
                    <div class="value">
                      {{ state.depositSnapshotVO.remark }}
                    </div>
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
