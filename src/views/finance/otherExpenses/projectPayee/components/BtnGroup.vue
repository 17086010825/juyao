<!--
 * @Author: bowen
 * @Date: 2022-09-29 10:12:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 21:33:07
 * @Description: 按钮组
-->
<script setup lang="ts">
defineProps({
  tableStatus: {
    type: String,
  },
  checkStatus: {
    type: Number,
  },
})
const emits = defineEmits(['add', 'copy', 'save', 'cancel', 'edit', 'delete'])
</script>

<template>
  <div class="btns">
    <div class="flex btns_left">
      <template v-if="tableStatus !== 'edit'">
        <el-button
          v-auth="['costVoucherOtherPayments:save']"
          type="primary"
          @click="emits('add')"
          >新 增</el-button
        >
        <el-button class="mr-12px" @click="emits('copy')">复 制</el-button>
      </template>
      <slot />
    </div>
    <div v-if="checkStatus !== 3" class="btns_right">
      <template v-if="tableStatus === 'edit'">
        <el-button
          v-auth="['costVoucherOtherPayments:save']"
          type="primary"
          @click="emits('save')"
        >
          保 存
        </el-button>
      </template>
      <el-button
        v-auth="['costVoucherOtherPayments:update']"
        v-else
        @click="emits('edit')"
        >修 改</el-button
      >
      <el-button
        v-auth="['costVoucherOtherPayments:delete']"
        style="color: #ff3838; border: 1px solid #ff3838"
        @click="emits('delete')"
        >删 除</el-button
      >
    </div>
  </div>
</template>

<style lang="scss" scoped>
.btns {
  display: flex;
  justify-content: space-between;
  margin-bottom: 24px;
  margin-top: 24px;
}
</style>
