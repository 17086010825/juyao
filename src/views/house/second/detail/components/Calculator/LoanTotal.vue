<!--
 * @Description: 贷款计算器
 * @Date: 2023-01-09 14:50:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-10 09:55:38
 * @FilePath: \juyao-business\src\views\house\second\detail\components\Calculator\loan.vue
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
      <LeftForm type="1" @count="count" />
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
  display: grid;
  grid-template-columns: 400px 1fr;

  main {
    padding: 15px 15px 50px;
    background-color: #fff;
  }

  aside {
    text-align: left;
    display: flex;
    flex-direction: column;
  }
}

.flex-row {
  display: flex;
}

.append-css {
  .el-input-group__append {
    padding: 0 3px;
  }

  .el-input__inner {
    padding: 0 3px;
  }

  .input1 {
    width: 140px;
  }

  .input2 {
    width: 120px;
  }

  .input3 {
    width: 100px;
  }

  .input4 {
    width: 140px;
  }
}
</style>
