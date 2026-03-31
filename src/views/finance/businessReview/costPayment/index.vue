<!--
 * @Description: 成本付款单审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 16:51:45
-->
<script setup lang="ts">
import ListAll from './listAll/ListAll.vue'
import ListPass from './listPass/ListPass.vue'
import ListReject from './listReject/ListReject.vue'
import ListWait from './listWait/ListWait.vue'
const pageValue = ref<any>('')

</script>
<template>
  <div class="box">
    <el-tabs v-model="pageValue" type="card">
      <el-tab-pane label="全部" :name="''">
        <ListAll v-if="pageValue === ''" />
      </el-tab-pane>
      <el-tab-pane label="待审核" :name="0">
        <ListPass v-if="pageValue === 0" />
      </el-tab-pane>
      <el-tab-pane label="已通过" :name="1">
        <ListReject v-if="pageValue === 1" />
      </el-tab-pane>
      <el-tab-pane label="已驳回" :name="2">
        <ListWait v-if="pageValue === 2" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
}
</style>
