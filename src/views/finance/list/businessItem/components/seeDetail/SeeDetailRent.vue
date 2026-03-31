<!--
 * @Description: 业务项目单查看详情
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-011 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-23 09:58:22
-->
<script setup lang="ts">
import BillsCard from '@/components/Card/BillsCard.vue'
import { StatusList } from '@/views/finance/hook/useStatus'
import { businessSnapshotDetail } from '@/api/finance/list'
import { VxeTablePropTypes } from 'vxe-table'

const props = defineProps({
  row: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close'])

const state = reactive({
  status: [],
  details: [],
  voucherCode: '',
  statisticalDetails: [],
})
const mergeFooterItems = ref([
  { row: 0, col: 1, rowspan: 1, colspan: 1 },
] as VxeTablePropTypes.MergeFooterItems)
const meanNum = (list: any[], field: string) => {
  let count = 0
  list.forEach((item) => {
    if (item.projectTypeName === '金融类') {
      count += Number(item[field])
    }
  })
  return count / list.length
}

const sumNum = (list: any[], field: string) => {
  let count = 0
  list.forEach((item) => {
    count += Number(item[field])
  })
  return count
}

const footerMethod: VxeTablePropTypes.FooterMethod = ({ columns, data }) => {
  const footerData = [
    columns.map((column, _columnIndex) => {
      if (_columnIndex === 0) {
        return '金融小记'
      }
      if (
        [
          'receivable',
          'received',
          'receivedRefund',
          'noReceivedRefund',
          'arrears',
        ].includes(column.field)
      ) {
        return meanNum(data, column.field)
      }
      return null
    }),
    columns.map((column, _columnIndex) => {
      if (_columnIndex === 0) {
        return '费用合计'
      }
      if (
        [
          'receivable',
          'received',
          'receivedRefund',
          'noReceivedRefund',
          'arrears',
        ].includes(column.field)
      ) {
        return sumNum(data, column.field)
      }
      return null
    }),
  ]
  return footerData
}
function onClose() {
  emits('close')
}
~(async () => {
  const res: any = await businessSnapshotDetail(props.row)
  Object.assign(state, res.data)
})()
</script>
<template>
  <div>
    <el-dialog
      width="1200"
      title="业务项目单"
      :model-value="true"
      :before-close="onClose"
    >
      <section class="process ml-20px">
        <div class="process-bar"><div /></div>
        <StatusList :statusList="state.status" />
      </section>
      <section class="mt-30px">
        <BillsCard :title="`单据编号：${state.voucherCode}`">
          <template #default="{ headerStyle }">
            <vxe-table
              border
              show-footer
              :merge-footer-items="mergeFooterItems"
              :footer-method="footerMethod"
              :footer-cell-style="headerStyle"
              :header-cell-style="headerStyle"
              :data="state.details"
            >
              >
              <vxe-table-column field="projectTypeName" title="项目类型" />
              <vxe-table-column field="projectDetailName" title="项目明细" />
              <vxe-table-column field="receivable" title="应收金额(元)" />
              <vxe-table-column field="received" title="收款金额(元)" />
              <vxe-table-column
                field="noReceivedRefund"
                title="未收款退款(元)"
              />
              <vxe-table-column field="receivedRefund" title="已收款退款(元)" />
              <vxe-table-column field="arrears" title="欠款金额(元)" />
            </vxe-table>
          </template>
        </BillsCard>
      </section>
      <section class="mt-60px p-24px pt-0">
        <el-table
          :header-cell-style="{
            backgroundColor: '#EBEEF2',
            borderColor: '#DBDEE9',
          }"
          border
          :data="state.statisticalDetails"
        >
          <el-table-column label="" prop="itemName" />
          <el-table-column label="中介类(元)" prop="intermediaryAmount" />
          <el-table-column label="金融类(元)" prop="financeAmount" />
          <el-table-column label="合计(元)" prop="totalAmount" />
        </el-table>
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
</style>
