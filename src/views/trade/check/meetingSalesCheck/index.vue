<!--
 * @Description: 成销审核
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import ListAll from './listAll/ListAll.vue'
import ListPass from './listPass/ListPass.vue'
import ListWait from './listWait/ListWait.vue'
import ListReject from './listReject/ListReject.vue'

const pageValue = ref(-1)
</script>
<template>
  <div class="box">
    <el-tabs v-model="pageValue" type="card">
      <el-tab-pane label="全部" :name="-1">
        <ListAll v-if="pageValue === -1" />
      </el-tab-pane>
      <el-tab-pane label="待审核" :name="0">
        <ListWait v-if="pageValue === 0" />
      </el-tab-pane>
      <el-tab-pane label="已通过" :name="1">
        <ListPass v-if="pageValue === 1" />
      </el-tab-pane>
      <el-tab-pane label="已驳回" :name="2">
        <ListReject v-if="pageValue === 2" />
      </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
}
</style>
