<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-19 09:49:34
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-07 14:07:38
 * @FilePath: \juyao-platform\src\views\port\recon\BillsConfig.vue
 * @Description: 每日对账
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import Detail from './components/Detail.vue'
import Statistics from './components/Statistics.vue'
const activeName = ref('detail')
const tabClick = (e) => {
  nextTick(() => {
    console.log(activeName.value)
  })
}
</script>

<template>
  <div>
    <el-tabs v-model="activeName" type="border-card">
      <el-tab-pane name="detail" label="详情"><Detail /></el-tab-pane>
      <el-tab-pane name="list" label="统计"><Statistics /> </el-tab-pane>
    </el-tabs>
  </div>
</template>

<style lang="scss" scoped>
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
</style>
