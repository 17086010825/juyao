<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:40:34
 * @Description: 表格组件
-->
<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['handleCallBack'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="tel" label="隐号号码" />
    <el-table-column prop="connectTime" label="通话时间" />
    <el-table-column prop="callDuration" label="通话时长(s)" />
    <el-table-column prop="userNick" label="员工姓名" />
    <el-table-column prop="userDeptName" label="所属部门" />
    <el-table-column prop="businessInfo" label="业务信息" />
    <el-table-column label="操作" min-width="140">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <!-- TODO:缺权限标识 -->
          <el-link
            v-auth="[row.butPcPerm, PERM.edit]"
            type="primary"
            @click="emits('handleCallBack', row)"
            >回拨</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
