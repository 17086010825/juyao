<!--
 * @Description: 定金返还单审核弹窗
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-23 14:47:05
-->
<script setup lang="ts">
import BtnDotStatus from '@/components/BtnDotStatus/BtnDotStatus.vue'
import BillsCard from '@/components/Card/BillsCard.vue'
import { useDetail } from './hook/useDetail'
import useDialog from '@/hook/useDialog'
import RejectDialog from '@/components/Reject/RejectDialog.vue'
import { statusOptions, StatusList } from '@/views/finance/hook/useStatus'

const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
  type: {
    type: String as PropType<'see' | 'check'>,
    required: true,
  },
})
const emits = defineEmits(['close', 'search'])
const { state, getDetail, passHandle, rejectHandle } = useDetail(props, emits)
const { dialog, openDialog, closeDialog } = useDialog()
function onClose() {
  emits('close')
}

function onComplete() {
  emits('close')
}
getDetail()

// todo
</script>
<template>
  <div>
    <el-dialog width="1200" :model-value="true" :before-close="onClose">
      <template #header>
        <header class="header flex justify-between pl-46px pt-14px pr-40px">
          <div class="title flex">
            <div class="mr-15px">定金返还单</div>
            <BtnDotStatus
              v-if="props.type === 'see'"
              :status="state.depositReturnSnapshotVO.voucherStatus"
              :options="statusOptions"
              >{{
                state.depositReturnSnapshotVO.voucherStatusName
              }}</BtnDotStatus
            >
          </div>
          <div v-if="props.type === 'check'">
            <el-button type="danger" plain @click="openDialog('reject')"
              >驳 回</el-button
            >
            <el-button type="success" @click="passHandle">通 过</el-button>
          </div>
        </header>
      </template>
      <section class="process ml-20px">
        <div class="process-bar"><div /></div>
        <StatusList @search="getDetail" :statusList="state.status" />
      </section>
      <section class="mt-30px">
        <BillsCard
          :sub-title="`合计:${state.depositReturnSnapshotVO.totalAmount}元`"
          :title="`单据编号：${state.depositReturnSnapshotVO.voucherCode}`"
        >
          <template #default="{ headerStyle }">
            <el-table
              :header-cell-style="headerStyle"
              class="p-24px"
              border
              :data="state.depositReturnSnapshotVO.details"
            >
              <el-table-column label="定金保管单号" prop="voucherCode" />
              <el-table-column label="已收定金(元)" prop="depositAmount" />
              <el-table-column label="已返定金(元)" prop="returnedAmount" />
              <el-table-column label="待返定金(元)" prop="tobeReturnedAmount" />
              <el-table-column label="返还金额(元)" prop="amount" />
            </el-table>
            <div class="additional-fields">
              <el-form label-width="120px">
                <el-row
                  v-if="
                    state.depositReturnSnapshotVO.depositReturnTypeName !==
                    '转收款'
                  "
                >
                  <el-col :span="8">
                    <el-form-item label="返还类型">
                      <span>{{
                        state.depositReturnSnapshotVO.depositReturnTypeName
                      }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="返还方">
                      <span>{{
                        state.depositReturnSnapshotVO.returnSquareName
                      }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="业主姓名">
                      <span>{{ state.depositReturnSnapshotVO.ownerName }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="收款人姓名">
                      <span>{{ state.depositReturnSnapshotVO.name }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="收款银行">
                      <span>{{ state.depositReturnSnapshotVO.bankInfo }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="银行卡号">
                      <span>{{
                        state.depositReturnSnapshotVO.bankCardNum
                      }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="备注：">
                      <span>{{ state.depositReturnSnapshotVO.remark }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="24">
                    <el-form-item label="证明材料:">
                      <div class="flex flex-wrap gap-16px">
                        <el-image
                          v-for="item in state.depositReturnSnapshotVO
                            ?.fileUrls ?? []"
                          :key="item"
                          :src="item"
                          :preview-src-list="[item]"
                          class="w-120px h-90px"
                        />
                      </div>
                    </el-form-item>
                  </el-col>
                </el-row>
                <el-row v-else>
                  <el-col :span="8">
                    <el-form-item label="返还类型">
                      <span>{{
                        state.depositReturnSnapshotVO.depositReturnTypeName
                      }}</span>
                    </el-form-item>
                  </el-col>
                  <el-col :span="8">
                    <el-form-item label="收款单编号">
                      <span>{{
                        state.depositReturnSnapshotVO.voucherCode
                      }}</span>
                    </el-form-item>
                  </el-col>
                </el-row>
              </el-form>
            </div>
          </template>
        </BillsCard>
      </section>
    </el-dialog>
    <!--
     组件名称  驳回原因弹窗
     :visible 控制弹窗的显示隐藏
     :loading 提交按钮的loading控制
     @close   处理弹窗的管理
     @submit  处理弹窗的提交，会传回驳回原因
   -->
    <RejectDialog
      v-if="dialog['reject']"
      :field="'content'"
      :fetch-fn="'depositReturnSlipReject'"
      :params="{
        dealId: props.row.dealId,
        recordId: props.row.recordId,
        content: '',
        version: props.row.version,
      }"
      :text-required="true"
      @close="closeDialog('reject')"
      @submit="rejectHandle"
    />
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
</style>
