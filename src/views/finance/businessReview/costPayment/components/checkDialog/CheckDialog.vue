<!--
 * @Description: 成本项目付款单审核弹窗
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-23 15:09:08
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
  // 是否展示下面的详情 序时薄详情不展示
  showDetail: {
    type: Boolean,
    default: true,
  },
})
const emits = defineEmits(['close', 'search'])
const { state, getDetail, passHandle, rejectHandle } = useDetail(props, emits)
const { dialog, openDialog, closeDialog } = useDialog()
function onClose() {
  emits('close')
}
const tableData = computed(() => {
  return state.costPaySnapshotVO.details.flatMap(
    ({ voucherCode, detailDetails }) =>
      detailDetails.map((detail) => ({ ...detail, voucherCode })),
  )
})

function spanMethodhandle({ row, rowIndex, columnIndex }) {
  const list = tableData.value
  if (columnIndex === 0) {
    let i = rowIndex
    // 首行
    if (rowIndex === 0 || list[i - 1].voucherCode !== row.voucherCode) {
      while (i < list.length && list[i].voucherCode === row.voucherCode) {
        i++
      }
      return [i - rowIndex, 1]
    }
    // 要合并的行
    return [0, 1]
  }
  return [1, 1]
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
            <div class="mr-15px">成本付款单</div>
            <BtnDotStatus
              v-if="props.type === 'see'"
              :status="state.costPaySnapshotVO.voucherStatus"
              :options="statusOptions"
              >{{ state.costPaySnapshotVO.voucherStatusName }}</BtnDotStatus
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
        <StatusList :statusList="state.status" />
      </section>
      <section class="mt-30px">
        <BillsCard
          :sub-title="`合计:${state.costPaySnapshotVO.totalAmount}元`"
          :title="`单据编号：${state.costPaySnapshotVO.voucherCode}`"
        >
          <template #default="{ headerStyle }">
            <el-table
              :span-method="spanMethodhandle"
              :header-cell-style="headerStyle"
              class="p-24px"
              border
              :data="tableData"
            >
              <el-table-column
                min-width="140px"
                prop="detailId"
                label="成本项目单号"
              />
              <el-table-column
                min-width="100px"
                prop="projectTypeName"
                label="项目类型"
              />
              <el-table-column
                min-width="100px"
                prop="expendTypeName"
                label="支出类型"
              />
              <el-table-column
                min-width="100px"
                prop="projectDetailName"
                label="支出明细"
              />
              <el-table-column
                min-width="100px"
                prop="costAmount"
                label="成本金额(元)"
              />
              <el-table-column
                min-width="100px"
                prop="paidAmount"
                label="已付金额(元)"
              />
              <el-table-column
                min-width="100px"
                prop="repayPayAmount"
                label="待付金额(元)"
              />
              <el-table-column
                min-width="100px"
                prop="amount"
                label="付款金额(元)"
              />
            </el-table>
            <el-form label-width="100px">
              <el-row>
                <el-col :span="8">
                  <el-form-item label="收款人姓名:">
                    {{ state.costPaySnapshotVO?.name }}
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="收款银行:">
                    {{ state.costPaySnapshotVO?.bankInfo }}
                  </el-form-item>
                </el-col>
                <el-col :span="8">
                  <el-form-item label="银行卡号:">
                    {{ state.costPaySnapshotVO?.bankCardNum }}
                  </el-form-item>
                </el-col>
              </el-row>
              <el-form-item label="备注:">
                {{ state.costPaySnapshotVO?.remark }}
              </el-form-item>
              <el-form-item label="证明材料:">
                <div class="flex flex-wrap gap-16px">
                  <el-image
                    v-for="item in state.costPaySnapshotVO?.fileUrls ?? []"
                    :key="item"
                    :src="item"
                    :preview-src-list="[item]"
                    class="w-120px h-90px"
                  />
                </div>
              </el-form-item>
            </el-form>
          </template>
        </BillsCard>
      </section>
      <section v-if="props.showDetail" class="mt-60px">
        <div class="section-title pl-20px mb-24px">
          <div>交易编号：</div>
          <div class="primary">{{ state.dealCode }}</div>
          <div class="ml-32px section-title-sub">
            本交易共有
            <span>{{ state.countVoucherBusiness }}</span> 个业务项目单
            <div class="ml-20px inline-block">
              已下预售证：
              <span>{{ state.flagPresale === 1 ? '是' : '否' }}</span>
            </div>
          </div>
        </div>
        <BillsCard
          :title="`本单据所属业务项目单 | ${state.businessVoucherCode ?? '-'}`"
        >
          <template #default="{ headerStyle }">
            <div
              class="card-desc pt-32px pl-54px"
              v-for="(item, i) in state.details || []"
              :key="i"
            >
              <div class="title">{{ item.projectTypeName }}</div>
              <div class="label">业绩金额：</div>
              <div class="value">{{ item.performanceAmount }}元</div>
              <div class="label">分成审核时间：</div>
              <div class="value">{{ item.checkDate }}</div>
            </div>

            <div class="table-header">成本项目汇总</div>
            <el-table
              :header-cell-style="headerStyle"
              class="p-24px pt-0"
              border
              :data="state.costDetails || []"
            >
              <el-table-column label="项目类型" prop="projectTypeName" />
              <el-table-column label="支出类型" prop="expendTypeName" />
              <el-table-column label="支出明细" prop="projectDetailName" />
              <el-table-column label="成本金额(元)" prop="costAmount" />
              <el-table-column label="已付金额(元)" prop="paidAmount" />
              <el-table-column label="待付金额(元)" prop="repayPayAmount" />
            </el-table>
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
      :fetch-fn="'vouchersCheckCostsPayReject'"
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
