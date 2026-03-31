<!--
 * @Description:税款计算器
 * @Date: 2023-01-09 16:49:05
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-09 16:56:47
 * @FilePath: \juyao-platform\src\components\calculator\tax.vue
-->
<script lang="ts" setup>
import { queryCalculator } from "@/api/house/second/operate"
import LeftForm from '@/views/house/second/detail/components/Calculator/LeftForm.vue'
import Table from '@/views/house/second/detail/components/Calculator/RightTable.vue'
const dataObj = ref()
// 计算
const count = (form) => {
  console.log("🚀 ~ file: loan.vue:13 ~ count ~ form:", form)
  queryCalculator(form).then(res => {
    console.log("🚀 ~ file: loan.vue:16 ~ queryCalculator ~ res:", res)
    dataObj.value = res.data
  })
}
</script>
<template>
  <header class="wrap">
    <main>
      <LeftForm type="2" @count="count" />
    </main>
    <aside>
      <Table :table-obj="dataObj" />
    </aside>
  </header>
</template>
<style scoped lang="scss">
.wrap {
  border: 1px solid #dfe4ed;
  border-top: none;
  display: flex;

  main {
    padding: 15px 15px 50px;
    background-color: #fff;
  }

  aside {
    height: 100%;
    flex-grow: 1;
    text-align: left;
    display: flex;
    flex-direction: column;
    grid-gap: 20px;
  }
}
</style>
