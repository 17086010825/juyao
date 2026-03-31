<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-23 10:55:40
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-23 11:14:44
 * @FilePath: \juyao-platform\src\views\rent\PaymentOrder\components\detail\Bill.vue
 * @Description: 付款单详情组件
-->
<script lang="ts" setup>
const props = defineProps({
  title: {
    type: Object,
    required: true,
  },
  subTotal: {
    type: [Number],
    default: 0,
  },
  status: {
    type: Number,
    default: 0,
  },
  options: {
    type: Array,
    default() {
      return [
        { code: 0, name: '待摊销', status: 'primary' },
        { code: 1, name: '已摊销', status: 'success' },
      ]
    },
  },
  hasTableFooter: {
    type: Boolean,
    default: true,
  },
})
</script>
<template>
  <div class="bill">
    <header class="bill-header" :class="options.find((e) => e.code === status).status">
      <div class="title">{{ title.num }}</div>
      <div class="code">
        <span>单据编号: {{ title.billCode }}</span>
      </div>
      <div class="status">
        {{ options.find((e) => e.code === status).name }}
      </div>
      <div style="margin-left: 20px">
        <slot name="right" />
      </div>
    </header>
    <div class="bill-table">
      <slot name="table" />
      <div v-if="hasTableFooter" class="table-footer">
        <div class="total">合计: {{ Number(subTotal).toFixed(2) }} 元</div>
      </div>
    </div>
    <div class="bill-form">
      <slot name="form" />
    </div>
    <div class="btn-box">
      <slot name="btn" />
    </div>
  </div>
</template>
<style scoped lang="scss">
.bill {
  border-radius: 5px;
  border: 1px solid #dbdee9;
  .bill-header {
    margin: 20px 0;
    display: flex;
    align-items: center;
    padding-left: 30px;
    height: 60px;
    &.primary {
      background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
      .title {
        color: #3370ff;
      }
      .status {
        background: rgba(51, 112, 255, 0.14);
        color: #3370ff;
      }
    }
    &.success {
      background: linear-gradient(270deg, #ffffff 0%, #daefe7 100%);
      .title {
        color: #1aa259;
      }
      .status {
        background: rgba(26, 162, 89, 0.14);
        color: #1aa259;
      }
    }
    .title {
      font-size: 30px;
      font-family: Bahnschrift;
    }
    .code {
      margin: 0 24px 0 14px;
      font-size: 16px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
    }
    .status {
      width: 70px;
      height: 25px;
      display: flex;
      justify-content: center;
      align-items: center;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
    }
  }
  .bill-table {
    margin: 0 20px;
    padding: 20px 0;
    border-bottom: 1px dashed #dbdee9;
  }
  .bill-form {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    margin: 20px;
    font-family: PingFangSC-Regular, PingFang SC;
    .item {
      display: flex;
      padding: 10px 0;
      .title {
        display: block;
        color: #c3ccd9;
        min-width: 80px;
      }
      .text {
        color: #1f2329;
      }
    }
  }
  .btn-box {
    text-align: right;
    padding-bottom: 30px;
    padding-right: 20px;
  }
}
.table-footer {
  height: 40px;
  background: #ecf2ff;
  border: 1px solid #b4caff;
  text-align: right;
  padding-right: 40px;
  line-height: 40px;
  div {
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #3370ff;
  }
}
</style>
