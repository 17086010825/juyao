<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:46:49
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
const emits = defineEmits(['handleDelete', 'handleBind', 'handleCancelBind'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column prop="tel" label="隐号号码" />
    <el-table-column prop="closeDate" label="有效截止时间" />
    <el-table-column prop="userCode" label="绑定员工编号" />
    <el-table-column prop="userNick" label="绑定员工姓名" />
    <el-table-column prop="userDeptName" label="所属部门" />
    <el-table-column prop="bindStatusName" label="绑定状态" />
    <el-table-column prop="operateUserName" label="绑定操作人" />
    <el-table-column prop="operateDate" label="绑定时间" />
    <el-table-column label="操作" min-width="140">
      <template #default="{ row }">
        <div class="jy-table-operator-box">
          <el-link
            v-auth="[row.butPcPerm, PERM.bind]"
            type="primary"
            @click="emits('handleBind', row)"
            >绑定</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.unbind]"
            type="primary"
            @click="emits('handleCancelBind', row)"
            >取消绑定</el-link
          >
          <el-link
            v-auth="[row.butPcPerm, PERM.delete]"
            type="primary"
            @click="emits('handleDelete', row)"
            >删除</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
