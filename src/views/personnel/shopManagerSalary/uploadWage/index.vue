<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 11:08:45
 * @Description: 工资上传
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/uploadWage/components/Table.vue'
import CreateModalVue from '@/views/personnel/shopManagerSalary/uploadWage/components/createModal/index.vue'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/uploadWage/store/useInfoStore'
import useDialog from '@/hook/useDialog'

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
const handleAdd = () => {
  openDialog('CreateModalVue', { title: '新增' })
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
      has-toolbar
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
            <QueryItem label="部门名称">
              <el-input placeholder="请选择部门名称" />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <div class="jy-table-operator-box" style="padding-right: 12px">
          <el-button type="primary" href="">下载工资模板</el-button>

          <div class="inline-block" style="margin-left: 12px">
            <label for="uploads" class="el-button el-button--primary"
              >上传工资</label
            >
            <input
              id="uploads"
              ref="uploadInput"
              type="file"
              multiple="multiple"
              class="el-upload__input"
              accept="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel"
            />
          </div>
        </div>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :max-height="maxHeight"
          :data="infoStore.list"
          @refresh="infoStore.getList()"
        />
      </template>
    </TableBox>
    <CreateModalVue
      :visible="dialog['CreateModalVue']"
      @close="closeDialog('CreateModalVue')"
    />
  </div>
</template>
<style lang="scss" scoped></style>
