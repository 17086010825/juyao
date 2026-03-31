<!--
 * @Description: 隐号管理-通话记录
 * @Version: 1.0
 * @Author: bowen
 * @Date: 2023-01-31 15:13:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:06:27
-->
<script setup lang="ts">
import { shortcuts } from '@/utils/utils'
import TableVue from './components/Table.vue'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'
import useMessage from '@/hook/useMessage'
import { cancelBindHiddenNumber, delHiddenNumber } from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'
import { useListStore } from './store/useListStore'
import useTableColumns from '@/hook/useTableColumns'

const store = useListStore()

const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()

// 列表配置项
const { columnList, initTableColumns, updateColumns } = useTableColumns()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  store.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  store.listParamsReset()
  store.getList()
}

const handleCurrentChange = (current) => {
  store.listParams.current = current
  store.getList()
}

const handleSizeChange = (size) => {
  store.listParams.size = size
  store.getList()
}

const handleTabChange = (e) => {
  store.getList()
}

/**
 * @description: 初始化tableColumns
 * @return {*}
 */
const initColumns = () => initTableColumns('ykt_call_record')

const handleColumnsChange = async (columnsList: TableColumnsType[]) => {
  await updateColumns('ykt_call_record', columnsList)
  store.getList()
  initColumns()
}

onMounted(() => {
  store.getList()
  initEnum()
  initColumns()
})
</script>

<template>
  <div>
    <el-tabs
      v-model="store.activeTab"
      type="card"
      @tab-change="handleTabChange"
    >
      <el-tab-pane label="最近三个月" name="three" />
      <el-tab-pane label="全部" name="all" />
    </el-tabs>
    <TableBox
      :loading="store.listLoadingStatus"
      :current="store.listParams.current"
      :size="store.listParams.size"
      :total="store.listTotal"
      :columns="columnList"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
      @columnsChange="handleColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="通话员工">
              <PeopleSearchVue
                v-model="store.listParams.user"
                @update:model-value="
                  (values) =>
                    (store.listParams.userId = values[values.length - 1])
                "
              />
            </QueryItem>
            <QueryItem label="通话状态">
              <el-select
                v-model="store.listParams.callResult"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in enumMap['YktCallStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="主叫真实号码">
              <el-input v-model="store.listParams.caller" placeholder="请输入"
            /></QueryItem>
            <QueryItem label="主叫分配号码">
              <el-input
                v-model="store.listParams.callerShow"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="被叫真实号码">
              <el-input
                v-model="store.listParams.called"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="被叫分配号码">
              <el-input
                v-model="store.listParams.calledShow"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="通话类型">
              <el-select
                v-model="store.listParams.recordType"
                placeholder="请选择"
                style="width: 100%"
              >
                <el-option
                  v-for="item in enumMap['RecordTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="通话时间">
              <el-date-picker
                v-model="store.listParams.queryData"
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
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="store.list"
          :column-list="columnList"
          :max-height="maxHeight"
        />
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
