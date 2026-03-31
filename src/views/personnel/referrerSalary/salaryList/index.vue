<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 11:26:40
 * @Description: 工资列表
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/referrerSalary/salaryList/components/Table.vue'
import DetailModalVue from '@/views/personnel/referrerSalary/salaryList/components/DetailModal/index.vue'
import { shortcuts } from '@/utils/utils'
import useMessage from '@/hook/useMessage'
import useDialog from '@/hook/useDialog'
import { useInfoStore } from '@/views/personnel/referrerSalary/salaryList/store/useInfoStore'

const infoStore = useInfoStore()
const { messageDiyBox } = useMessage()
const { dialog, openDialog, closeDialog } = useDialog()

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
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {}
</script>
<template>
  <div>
    <TableBox
      :loading="infoStore.listLoadingStatus"
      :current="infoStore.listParams.current"
      :size="infoStore.listParams.size"
      :total="infoStore.listTotal"
      :show-setting="false"
      show-toolbar
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          has-more
          has-add
          add-perm-name="noPerm"
          add-name="工资计算"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="转介绍人">
              <el-date-picker
                type="month"
                value-format="yyyyMM"
                style="width: 100%"
                placeholder="请选择月份"
              />
            </QueryItem>
            <QueryItem label="被介绍人">
              <el-input placeholder="请选择门店名称" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="达标日期">
              <el-date-picker
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                :shortcuts="shortcuts"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="满足条件">
              <el-select placeholder="请选择审核状态"> </el-select>
            </QueryItem>
            <QueryItem label="已经处理">
              <el-select placeholder="请选择审核状态"> </el-select>
            </QueryItem>
            <QueryItem label="付款月份">
              <el-date-picker
                type="month"
                value-format="yyyyMM"
                style="width: 100%"
                placeholder="请选择月份"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group model-value="全部">
          <el-radio-button label="全部" />
          <el-radio-button label="待付款" />
          <el-radio-button label="已付款" />
        </el-radio-group>
      </template>
      <template #toolbarRight>
        <el-radio-group model-value="工资确认">
          <el-radio-button label="工资确认" />
          <el-radio-button label="未确认" />
          <el-radio-button label="确认" />
          <el-radio-button label="部分确认" />
          <el-radio-button label="驳回" />
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :max-height="maxHeight"
          :data="infoStore.list"
          @detail="openDialog('DetailModal')"
          @refresh="infoStore.getList()"
        />
      </template>
    </TableBox>
    <DetailModalVue
      :visible="dialog['DetailModal']"
      @close="closeDialog('DetailModal')"
    />
  </div>
</template>
<style lang="scss" scoped></style>
