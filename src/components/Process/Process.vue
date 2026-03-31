<script setup lang="ts">
interface FinanceBillProcess {
  status: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
  [prop: string]: unknown
}
const props = defineProps({
  process: {
    type: Array as PropType<FinanceBillProcess[]>,
    required: true,
  },
})
const processEnum = {
  0: '制单',
  1: '待审核',
  2: '已通过',
  3: '已驳回',
  4: '待付款',
  5: '已付款',
  6: '付款失败',
  7: '待对账',
  8: '对账成功',
  9: '对账失败',
}
</script>
<template>
  <div class="process">
    <div class="process-bar"><div /></div>
    <div v-for="(item, i) in process" :key="i" class="process-item">
      <CheckDotStatus
        class="mr-20px"
        :status="item.status"
        :options="{
          0: 'complete',
          1: 'destroy',
          2: 'complete',
          3: 'fail',
          4: 'destroy',
          5: 'complete',
          6: 'fail',
          7: 'destroy',
          8: 'complete',
          9: 'fail',
        }"
        >{{ processEnum[item.status] }}</CheckDotStatus
      >
      <!--  制单人  -->
      <template v-if="[0].includes(item.status)">
        <div class="label">制单人：</div>
        <div class="value">{{ item.checkName }}</div>
        <div class="label">制单时间：</div>
        <div class="value">{{ item.date }}</div>
      </template>
      <!--    待审核/已通过  -->
      <template v-if="[1, 2].includes(item.status)">
        <div class="label">审核人：</div>
        <div class="value">{{ item.checkName }}</div>
        <div class="label">审核时间：</div>
        <div class="value">{{ item.date }}</div>
      </template>
      <!--     已驳回 -->
      <template v-if="[3].includes(item.status)">
        <div class="label">审核人：</div>
        <div class="value">{{ item.checkName }}</div>
        <div class="label">审核时间：</div>
        <div class="value">{{ item.date }}</div>
        <div class="reject w-full">
          <div class="label">驳回原因：</div>
          <div class="value">{{ item.rejectReason }}</div>
        </div>
      </template>
      <!--      4: 待付款-->
      <!--      5: 已付款-->
      <template v-if="[5].includes(item.status)">
        <div class="label">审核人：</div>
        <div class="value">{{ item.checkName }}</div>
        <div class="label">审核时间：</div>
        <div class="value">{{ item.date }}</div>
        <div class="w-full">
          <div class="label">银行信息：</div>
          <div class="value">{{ item.rejectReason }}</div>
        </div>
        <div class="w-full">
          <div class="label">银行信息：</div>
          <div class="value">{{ item.rejectReason }}</div>
        </div>
        <div class="w-full">
          <div class="label">银行信息：</div>
          <div class="value">{{ item.rejectReason }}</div>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped lang="scss">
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
</style>
