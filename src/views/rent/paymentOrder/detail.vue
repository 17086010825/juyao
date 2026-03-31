<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 10:25:31
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-02 09:03:03
 * @FilePath: \juyao-platform\src\views\rent\paymentOrder\detail.vue
 * @Description: 付款单-详情
-->
<script lang="ts" setup>
import { useRoute } from 'vue-router'
import { showBtn } from '@/views/rent/paymentOrder/store/showBtn'
import TitleBar from '@/components/TitleBar/blue.vue'
import moment from 'moment'
import Bill from './components/detail/Bill.vue'
import PayDialog from './detailDialog/PayDialog.vue'
import { payDetailStore } from './store/detail'

const { detailState, getDetail, checkHandler, paymentDialogClick } =
  payDetailStore()
const route = useRoute()
onMounted(() => {
  detailState.billId = route.query.id
  getDetail()
})
</script>
<template>
  <div ref="pageRef" class="tab-payment-order">
    <TitleBar>
      <template #title>付款单</template>
      <template #subtitle>({{ detailState.data.contractCode }})</template>
    </TitleBar>
    <Bill
      :title="{
        billCode: detailState.data.documentNo,
      }"
      :options="detailState.checkOptions"
      :status="
        detailState.data.toExamine === 2
          ? detailState.data.payment + 2
          : detailState.data.toExamine
      "
      :sub-total="Number(detailState.data.totalAmount)"
    >
      <template #table>
        <el-table
          v-for="(item, index) in detailState.data.listPayment"
          :key="index"
          :data="item"
          border
          header
        >
          <el-table-column label="收款明细" prop="detailed" />
          <el-table-column label="收款金额（元）" prop="cost">
            <template #default="slotData">{{
              slotData.row.cost ? slotData.row.cost : '0.00'
            }}</template>
          </el-table-column>
          <el-table-column label="所缴费用期间" prop="period" />
        </el-table>
      </template>
      <template #form>
        <div class="item">
          <span class="title">制单人：</span>
          <span class="text">{{
            detailState.data.preparer ? detailState.data.preparer : '-'
          }}</span>
        </div>
        <div class="item">
          <span class="title">审核人：</span>
          <span class="text">{{
            detailState.data.reviewer ? detailState.data.reviewer : '-'
          }}</span>
        </div>
        <div class="item">
          <span class="title">记账人：</span>
          <span class="text">{{
            detailState.data.bookkeeper ? detailState.data.bookkeeper : '-'
          }}</span>
        </div>
        <div class="item">
          <span class="title">付款人：</span>
          <span class="text">{{
            detailState.data.payee ? detailState.data.payee : '-'
          }}</span>
        </div>
        <div class="item">
          <span class="title">付款银行：</span>
          <span class="text">{{
            detailState.data.bank ? detailState.data.bank : '-'
          }}</span>
        </div>
        <div class="item">
          <span class="title">付款账号：</span>
          <span class="text">{{
            detailState.data.accountBNumber
              ? detailState.data.accountBNumber
              : '-'
          }}</span>
        </div>
      </template>
      <template #btn>
        <el-button
          v-if="showBtn(1, detailState.data)"
          type="primary"
          @click="checkHandler(1, '复核')"
          >复核</el-button
        >
        <el-button
          v-if="showBtn(2, detailState.data)"
          type="warning"
          @click="checkHandler(2, '反复核')"
          >反复核</el-button
        >
        <el-button
          v-if="showBtn(3, detailState.data)"
          type="success"
          @click="checkHandler(3, '审核')"
          >审核</el-button
        >
        <el-button
          v-if="showBtn(4, detailState.data)"
          type="warning"
          @click="checkHandler(4, '反审核')"
          >反审核</el-button
        >
        <el-button
          v-if="showBtn(5, detailState.data)"
          type="success"
          @click="paymentDialogClick"
          >付 款</el-button
        >

        <!-- <el-button class="border-blue" type @click="showTimeDialog = true"
          >修改摊销时间</el-button
        > -->
        <!-- <el-button class="border-blue" type @click="printVisible = true"
          >打印收据</el-button
        > -->
      </template>
      <template #right>
        <span v-if="detailState.data.createTime"
          >({{
            moment(detailState.data.createTime, 'YYYYMMDDHHmmss').format(
              'YYYY-MM-DD',
            )
          }})</span
        >
      </template>
    </Bill>
    <!-- 付款 -->
    <PayDialog
      v-if="detailState.payVisible"
      :data="detailState.data"
      @cancel="detailState.payVisible = false"
      @get-detail="getDetail"
    />
  </div>
</template>
<style scoped lang="scss">
.tab-payment-order {
  position: relative;
  background-color: #fff;
  border: 1px solid #dbdee9;
  padding: 20px;
}

.add-btn {
  margin-bottom: 20px;
}

.dialog-grid-box {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-column-gap: 60px;

  .item-1 {
    grid-column-start: 1;
    grid-column-end: 3;
  }
}

.dialog-footer {
  margin: 20px 0;
  text-align: right;
}

.border-blue {
  color: #3370ff !important;
  border-color: #3370ff !important;
}

.dialog-footer {
  text-align: right;
}
.form-box {
  display: grid;
  padding: 30px;
  grid-template-columns: 100px 1fr;
  grid-gap: 20px;
  align-items: center;
  .form-item-label {
  }
  .form-item-value {
    width: 100%;
  }
}
:deep(.bill-form) {
  grid-template-columns: repeat(3, 1fr) !important;
}
</style>
