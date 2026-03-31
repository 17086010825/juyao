<!--
 * @Author: bowen
 * @Date: 2023-04-21 09:26:09
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-23 10:36:13
 * @Description: 店长工资C表
-->
<script setup lang="ts">
import TableVue from '@/views/personnel/shopManagerSalary/cTable/components/Table.vue'
import useMessage from '@/hook/useMessage'
import AllBtnVue from '@/components/ExportBtn/AllBtn.vue'
import { useInfoStore } from '@/views/personnel/shopManagerSalary/cTable/store/useInfoStore'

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
 * @description: 生成金蝶凭证
 * @return {*}
 */
const handleInit = () => {
  // messageDiyBox(
  //   {
  //     title: '提示',
  //     text: '审核通过后将生成总监工资C表，请谨慎操作！',
  //     successMessage: '审核成功!',
  //     errorMessage: '审核失败!',
  //   },
  //   () => {},
  //   'warning',
  // )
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
      show-toolbar
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-perm-name="noPerm"
          addName="生成金蝶凭证"
          @search="onSearch"
          @reset="onReset"
          @add="handleInit"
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
          </template>
        </QueryBox>
      </template>
      <template #toolbarRight>
        <div class="jy-table-operator-box" style="padding-right: 12px">
          <el-button>店长净利润计算</el-button>
          <el-button>店长经纪人工资结转</el-button>
          <el-button>店长实发工资计算</el-button>
          <el-button>工资审核</el-button>
          <el-button>生成D表工资</el-button>
          <AllBtnVue
            button-name="导出excel"
            file-name="店长工资C表"
            button-type="default"
            type="shareholderWageCExport"
          />
          <AllBtnVue
            button-name="本月实收业绩与大股东清单核对导出"
            file-name="本月实收业绩与大股东清单核对"
            button-type="default"
            type="verifyRealityWageCExport"
          />
          <AllBtnVue
            button-name="店长工资前置校验数据导出"
            file-name="店长工资前置校验数据"
            button-type="default"
            type="prepositionWageCExport"
          />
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
  </div>
</template>
<style lang="scss" scoped></style>
