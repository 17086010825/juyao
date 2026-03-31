<!--
 * @Description: 合同审核列表
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import ListAll from './listAll/ListAll.vue'
import ListPass from './listPass/ListPass.vue'
const pageValue = ref(0)
</script>
<template>
  <div class="box">
    <el-tabs v-model="pageValue" type="card">
      <el-tab-pane label="全部" :name="0">
        <ListAll v-if="pageValue === 0" />
      </el-tab-pane>
      <el-tab-pane label="待审核" :name="1" />
      <el-tab-pane label="已通过" :name="2">
        <ListPass v-if="pageValue === 2" />
      </el-tab-pane>
      <el-tab-pane label="已驳回" :name="3" />
    </el-tabs>
  </div>
</template>

<style scoped lang="scss">
.box {
  background-color: #fff;
}
</style>
