<!--
 * @Description: 付款
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-11 14:16:18
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-04-19 17:40:52
-->
<script setup lang="ts">
import ListAll from './listAll/ListAll.vue'
import ListPass from './listPass/ListPass.vue'
import ListReject from './listReject/ListReject.vue'
import ListWait from './listWait/ListWait.vue'
import ListFail from './listFail/ListFail.vue'
const pageValue = ref<any>('')
</script>
<template>
  <div class="box">
    <el-tabs v-model="pageValue" type="card">
      <el-tab-pane label="全部" :name="''">
        <ListAll v-if="pageValue === ''" />
      </el-tab-pane>
      <el-tab-pane label="待付款" :name="10">
        <ListPass v-if="pageValue === 10" />
      </el-tab-pane>
      <el-tab-pane label="已付款" :name="11">
        <ListReject v-if="pageValue === 11" />
      </el-tab-pane>
      <el-tab-pane label="已作废" :name="12">
        <ListWait v-if="pageValue === 12" />
      </el-tab-pane>
      <el-tab-pane label="已驳回" :name="9">
        <ListFail v-if="pageValue === 9" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
}
</style>
