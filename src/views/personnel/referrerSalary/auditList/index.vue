<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-24 14:31:19
 * @Description: 审核列表
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/referrerSalary/auditList/components/Table.vue'
import { shortcuts } from '@/utils/utils'
import useMessage from '@/hook/useMessage'
import { useInfoStore } from '@/views/personnel/referrerSalary/auditList/store/useInfoStore'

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
          add-name="转介凭证"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="确认人">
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
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group model-value="全部">
          <el-radio-button label="全部" />
          <el-radio-button label="待审核" />
          <el-radio-button label="审核通过" />
          <el-radio-button label="审核驳回" />
        </el-radio-group>
      </template>
      <template #toolbarRight>
        <el-button>回执单上传</el-button>
        <el-button>导出全部</el-button>
        <el-radio-group model-value="全部" style="margin-left: 12px">
          <el-radio-button label="全部" />
          <el-radio-button label="待付款" />
          <el-radio-button label="已付款" />
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :max-height="maxHeight"
          :data="infoStore.list"
          @refresh="infoStore.getList()"
        />
        <div class="total">
          分摊工资总金额<strong style="padding: 0 6px">123</strong>元
        </div>
      </template>
    </TableBox>
  </div>
</template>
<style lang="scss" scoped>
.total {
  padding-right: 20px;
  height: 40px;
  line-height: 40px;
  background-color: #f5faff;
  color: #3370ff;
  font-size: 14px;
  text-align: right;
}
</style>
