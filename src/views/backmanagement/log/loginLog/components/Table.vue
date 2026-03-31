<!--
 * @Author: bowen
 * @Date: 2023-03-03 15:07:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 19:31:57
 * @Description: file content
-->

<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'

defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
    default: [],
  },
  maxHeight: {
    type: Number,
    required: true,
  },
})
const emits = defineEmits(['handleLogout'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="userNick" label="姓名" />
    <el-table-column prop="deptName" label="所属部门" />
    <el-table-column prop="userName" label="登录账号" />
    <el-table-column prop="ipAddress" label="登录IP" />
    <el-table-column prop="deviceTypeName" label="终端类型" />
    <el-table-column prop="lastLoginTime" label="最后登录时间" />

    <el-table-column label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link type="primary" @click="emits('handleLogout', row)"
            >强制登出</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
