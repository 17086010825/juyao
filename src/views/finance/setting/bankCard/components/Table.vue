<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 08:59:55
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
const emits = defineEmits(['refresh', 'handleEdit', 'handleDelete'])
</script>

<template>
  <el-table :data="data" :style="{ height: maxHeight + 'px' }">
    <el-table-column type="selection" width="55" />
    <!--    <el-table-column prop="cardCode" min-width="100" label="编号" />-->
    <el-table-column min-width="100" prop="bankInfo" label="银行卡信息" />
    <el-table-column min-width="180" prop="cardNum" label="银行卡号" />
    <el-table-column min-width="80" label="状态">
      <template #header>
        <div class="pl10">状态</div>
      </template>
      <template #default="scope">
        <dot-status :options="{ 1: 'complete', 0: 'fail' }" :status="scope.row.flagValid">{{
          scope.row.flagValidName
        }}</dot-status>
      </template>
    </el-table-column>
    <el-table-column min-width="240" prop="licenseFullName" label="执照全称" />
    <el-table-column min-width="80" prop="usingSubjectName" label="使用主体" />
    <el-table-column min-width="240" label="所属人信息">
      <template #default="scope"> {{ scope.row.userDept }} {{ scope.row.userName }} </template>
    </el-table-column>
    <el-table-column min-width="180" label="录入时间">
      <template #default="scope">
        {{ scope.row.creatorDept }} {{ scope.row.creator }}
        <span>({{ scope.row.createTime }})</span>
      </template>
    </el-table-column>
    <el-table-column prop="name" label="操作" min-width="140" fixed="right">
      <template #default="{ row }">
        <el-button v-auth="[row.butPcPerm, PERM.edit]" link type="primary" @click="emits('handleEdit', row)"
          >修改</el-button
        >
        <el-button
          v-auth="[row.butPcPerm, PERM.delete]"
          link
          type="danger"
          @click="emits('handleDelete', row.id, row.version)"
          >删除</el-button
        >
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped></style>
