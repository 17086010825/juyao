<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 15:49:38
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-11 17:01:42
 * @FilePath: \juyao-platform\src\views\rent\receipt\detail.vue
 * @Description: 收款单-详情
-->
<script lang="ts" setup>
import TitleBar from '@/components/TitleBar/blue.vue'
import { showBtn } from '@/views/rent/paymentOrder/store/showBtn'
import Bill from '@/views/rent/paymentOrder/components/detail/Bill.vue'
import ReceiptDialog from './dialog/ReceiptDialog.vue'
import EditDiaog from './dialog/EditDiaog.vue'
import { useRoute } from 'vue-router'
import { useRecDetailStore } from './store/detail'
const { detailState, getDetail, checkHandler } = useRecDetailStore()
const route = useRoute()
onMounted(() => {
  detailState.billId = route.query.id
  detailState.dealCode = route.query.code
  getDetail()
})
</script>
<template>
  <div ref="pageRef" class="tab-payment-order">
    <TitleBar class="blue">
      <template #title> 收款单 </template>
      <template #subtitle> ({{ detailState.dealCode }})</template>
    </TitleBar>
    <Bill
      :title="{
        billCode: detailState.data.documentNo,
      }"
      :options="detailState.checkOptions"
      :status="
        detailState.data.toExamine === 2
          ? detailState.data.collection + 2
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
          <el-table-column label="明细" prop="detailed" />
          <el-table-column label="金额（元）" align="right">
            <template #default="data">
              {{ Number(data.row.cost).toFixed(2) }}
            </template>
          </el-table-column>
          <el-table-column
            min-width="200px"
            label="所缴费用期间"
            prop="period"
          />
          <el-table-column label="收款银行">
            <div>{{ detailState.data.bank }}</div>
          </el-table-column>
        </el-table>
      </template>
      <template #form>
        <div class="item">
          <span class="title">制单人：</span>
          <span class="text">{{ detailState.data.preparer || '-' }}</span>
        </div>
        <div class="item">
          <span class="title">审核人：</span>
          <span class="text">{{ detailState.data.reviewer || '-' }}</span>
        </div>
        <div class="item">
          <span class="title">记账人：</span>
          <span class="text">{{ detailState.data.bookkeeper || '-' }}</span>
        </div>
        <div class="item">
          <span class="title">收款人：</span>
          <span class="text">{{ detailState.data.payee || '-' }}</span>
        </div>
        <div class="item">
          <span class="title">收款银行：</span>
          <span class="text">{{ detailState.data.bank || '-' }}</span>
        </div>
        <div class="item">
          <span class="title">收款账号：</span>
          <span class="text">{{ detailState.data.accountBNumber || '-' }}</span>
        </div>
      </template>
      <template #btn>
        <el-button
          v-if="showBtn(1, detailState.data)"
          type="primary"
          @click="checkHandler(detailState.data.id, 1, '复核')"
          >复核</el-button
        >
        <el-button
          v-if="showBtn(2, detailState.data)"
          type="warning"
          @click="checkHandler(detailState.data.id, 2, '反复核')"
          >反复核</el-button
        >
        <el-button
          v-if="showBtn(3, detailState.data)"
          type="primary"
          @click="checkHandler(detailState.data.id, 3, '审核')"
          >审核</el-button
        >
        <el-button
          v-if="showBtn(4, detailState.data)"
          type="warning"
          @click="checkHandler(detailState.data.id, 4, '反审核')"
          >反审核</el-button
        >
        <el-button
          v-if="showBtn(7, detailState.data)"
          type="success"
          @click="detailState.receiptDialog = true"
          >收 款</el-button
        >
        <el-button
          v-if="showBtn(null, detailState.data)"
          type="primary"
          @click="detailState.editDiaog = true"
          >修 改</el-button
        >
        <!-- <el-button class="border-blue" type="">打印收据</el-button> -->
      </template>
    </Bill>
    <!-- 收款 -->
    <ReceiptDialog
      v-if="detailState.receiptDialog"
      :data="detailState.data"
      @determine=";(detailState.receiptDialog = false), getDetail()"
      @onCancel="detailState.receiptDialog = false"
    />
    <!-- 修改 -->
    <EditDiaog
      v-if="detailState.editDiaog"
      :data="detailState.data"
      @close="detailState.editDiaog = false"
    />
  </div>
</template>
<style scoped lang="scss">
.tab-payment-order {
  position: relative;
  background-color: #fff;
  border: 1px solid #dbdee9;
  padding: 80px 20px 20px;
  .blue {
    position: absolute;
    width: 100%;
    top: 20px;
    left: 0;
  }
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

.payment-dialog-item {
  display: grid;
  grid-gap: 20px;
  grid-template-columns: auto 1fr;
  align-items: center;
}

.dialog-footer {
  text-align: right;
}
.title {
  color: #c3ccd9;
}
:deep(.bill-form) {
  grid-template-columns: repeat(3, 1fr) !important;
}
</style>
