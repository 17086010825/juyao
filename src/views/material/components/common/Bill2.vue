<!--
  单据组件2
-->
<template>
  <div class="bill2" :class="[hasBorder ? 'border' : '']">
    <header class="header">
      <div class="header_title" :class="[hasRowPadding ? 'padding' : '']">
        <slot name="header" />
      </div>
      <div class="header_lineBox">
        <div class="header_line1" />
        <div class="header_line2" />
      </div>
    </header>
    <main ref="main" class="main">
      <div class="main_table">
        <slot name="content" />
      </div>
      <div v-show="hasFooter" class="main_sum">合计:&nbsp;{{ Number(subTotal).toFixed(2) }}</div>
    </main>
    <footer class="footer">
      <div class="footer_line" />
      <div class="footer_title" :class="[hasRowPadding ? 'padding' : '']">
        <slot name="footer" />
      </div>
    </footer>
  </div>
</template>

<script setup lang="ts">
const props = defineProps({
  hasFooter: {
    type: Boolean,
    default: false,
  },
  subTotal: {
    type: Number,
    default: 0,
  },
  hasRowPadding: {
    type: Boolean,
    default: true,
  },
  hasBorder: {
    type: Boolean,
    default: false,
  },
})
</script>

<style lang="scss">
.bill2 {
  &.border {
    box-shadow: 0px 0px 10px 0px rgb(173 173 173 / 50%);
    border: 1px solid #dbdee9;
  }
  display: flex;
  flex-direction: column;
  .header {
    .header_title {
      padding-bottom: 12px;
    }
    .header_lineBox {
      .header_line1 {
        height: 2px;
        margin-bottom: 2px;
        background: #515459;
      }
      .header_line2 {
        height: 1px;
        background: #515459;
      }
    }
  }
  .main {
    flex: 1;
    padding: 10px 0;
    .main_sum {
      display: flex;
      padding-right: 40px;
      justify-content: flex-end;
      align-items: center;

      height: 40px;
      background: #ecf2ff;
      color: #3370ff;
      border: 1px solid #b4caff;
      font-size: 14px;
      line-height: 22px;
    }
  }
  .footer {
    .footer_line {
      height: 1px;
      background: #515459;
    }
    .footer_title {
      padding-top: 10px;
      padding-bottom: 20px;
    }
  }
  .header_title,
  .footer_title {
    &.padding {
      padding-left: 12px;
    }

    display: flex;
    > div {
      flex-grow: 1;
      font-size: 14px;
      font-family: PingFangSC-Regular, PingFang SC;
      color: #646a73;
    }
  }
}
</style>
