<script setup lang="ts">
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
  subTitle: {
    type: String,
    default: '',
  },
})
const tableHeaderCellStyle = { backgroundColor: '#EBEEF2', borderColor: '#DBDEE9' }
</script>
<template>
  <div class="BillsCard">
    <header class="header gap-40px">
      <div class="header-title">{{ title }}</div>
      <div>{{ subTitle }}</div>
    </header>
    <main>
      <slot :header-style="tableHeaderCellStyle" />
    </main>
  </div>
</template>

<style scoped lang="scss">
.BillsCard {
  background: #ffffff;
  box-shadow: 0px 0px 6px 0px rgba(0, 0, 0, 0.2);
  border-radius: 5px;
  border: 1px solid #dbdee9;
  padding: 22px 0 42px 0;
  .header {
    height: 58px;
    background: linear-gradient(270deg, #ffffff 0%, #e2ebff 100%);
    display: flex;
    align-items: center;
    padding: 0 25px;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #1f2329;
    .header-title {
      font-size: 16px;
      font-weight: 600;
      color: #3370ff;
    }
  }
}
</style>
