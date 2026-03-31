<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 14:40:57
 * @Description: 大股东清单
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/shareholder/components/Table.vue'
import AllBtnVue from '@/components/ExportBtn/AllBtn.vue'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/shareholder/store/useInfoStore'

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
          :has-more="false"
          has-add
          add-perm-name="noPerm"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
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
            <QueryItem label="门店名称">
              <el-input placeholder="请选择门店名称" />
            </QueryItem>
            <QueryItem label="审核状态">
              <el-select placeholder="请选择审核状态"> </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <AllBtnVue
          file-name="大股东清单逻辑校验"
          button-name="按月份清单逻辑校验导出"
          button-type="default"
          type="currentShareholderValidateExport"
        />
        <AllBtnVue
          file-name="大股东清单业务校验"
          button-name="清单业务校验导出"
          type="shareholderPerformanceExport"
          button-type="default"
        />
        <AllBtnVue
          file-name="大股东清单"
          button-name="数据导出"
          type="shareholderDataExport"
          button-type="default"
        />
      </template>
      <template #toolbarRight>
        <el-button type="danger">复制清单</el-button>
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
