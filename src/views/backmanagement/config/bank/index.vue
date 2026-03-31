<!--
 * @Description: 银行管理
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2023-02-09 14：00
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 15:03:49
-->
<script setup lang="ts">
import BankPage from '@/views/backmanagement/config/bank/page/bankPage/BankPage.vue'
import OpenBankPage from '@/views/backmanagement/config/bank/page/openBankPage/OpenBankPage.vue'
</script>
<template>
  <div class="page">
    <section class="list">
      <BankPage />
    </section>
    <section class="list">
      <OpenBankPage />
    </section>
  </div>
</template>

<style lang="scss" scoped>
.page {
  background-color: #fff;
  display: grid;
  grid-template-columns: 50% 50%;
  gap: 20px;
  .list {
    padding: 8px;
  }
}
</style>
