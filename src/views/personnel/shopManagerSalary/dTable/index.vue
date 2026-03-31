<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 11:11:42
 * @Description: 店长工资D表
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/dTable/components/Table.vue'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/dTable/store/useInfoStore'

const infoStore = useInfoStore()
const { messageDiyBox } = useMessage()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  infoStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  infoStore.listParamsReset()
  infoStore.getList()
}

/**
 * @description:当前页发生变化
 * @param {*} current
 * @return {*}
 */
const handleCurrentChange = (current) => {
  infoStore.listParams.current = current
  infoStore.getList()
}

/**
 * @description: 当前页数量发生变化
 * @param {*} size
 * @return {*}
 */
const handleSizeChange = (size) => {
  infoStore.listParams.size = size
  infoStore.getList()
}

/**
 * @description: 审核
 * @return {*}
 */
const handleAudit = () => {
  messageDiyBox(
    {
      title: '提示',
      text: '审核通过后将生成总监工资C表，请谨慎操作！',
      successMessage: '审核成功!',
      errorMessage: '审核失败!',
    },
    () => {},
    'warning',
  )
}
</script>
<template>
  <div>
    <TableBox
      :loading="infoStore.listLoadingStatus"
      :current="infoStore.listParams.current"
      :size="infoStore.listParams.size"
      :total="infoStore.listTotal"
      :show-setting="false"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="noPerm"
          addName="审核"
          @search="onSearch"
          @reset="onReset"
          @add="handleAudit"
        >
          <template #show>
            <QueryItem label="清单月份">
              <el-date-picker
                type="month"
                value-format="yyyyMM"
                style="width: 100%"
                placeholder="请选择月份"
              />
            </QueryItem>
            <QueryItem label="部门名称">
              <el-input placeholder="请选择部门名称" />
            </QueryItem>
            <QueryItem label="发放状态">
              <el-select placeholder="请选择发放状态"> </el-select>
            </QueryItem>
            <QueryItem label="员工姓名">
              <el-select placeholder="选择用户"> </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :max-height="maxHeight"
          :data="infoStore.list"
          @refresh="infoStore.getList()"
        />
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped></style>
