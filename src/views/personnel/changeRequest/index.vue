<!--
 * @Author: bowen
 * @Date: 2022-11-25 10:13:35
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-05 08:54:08
 * @Description: file content
-->
<script setup lang="ts">
import TableVue from './components/Table.vue'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'
import { useListStore } from './store/useListStore'
import { withdrawnChangeLog } from '@/api/personnel'
import useMessage from '@/hook/useMessage'
import useEnum from '@/hook/useEnum'
import useDate from '@/hook/useDate'

const listStore = useListStore()
const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()
const { shortcuts } = useDate()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  listStore.getList()
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  listStore.listParamsReset()
  listStore.getList()
}

const handleCurrentChange = (current) => {
  listStore.listParams.current = current
  listStore.getList()
}

/**
 * @description: 撤回
 * @param {*} row
 * @return {*}
 */
const handleWithdrawn = (row) => {
  messageBox('撤回', () => withdrawnChangeLog({ id: row.id }), 'warning').then(() => {
    listStore.getList()
  })
}

onMounted(() => {
  listStore.getList()
  initEnum()
})
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      :loading="listStore.listLoadingStatus"
      :total="listStore.listTotal"
      :current="listStore.listParams.current"
      :size="listStore.listParams.size"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="审批状态">
              <el-select v-model="listStore.listParams.checkStatus" class="jy-el-select">
                <el-option
                  v-for="item in enumMap['FlowStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="变动类型">
              <el-select v-model="listStore.listParams.changeType" class="jy-el-select">
                <el-option
                  v-for="item in enumMap['UserChangeTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="员工姓名"> <PeopleSearchVue v-model="listStore.listParams.userId" /> </QueryItem>
            <QueryItem label="申请时间">
              <el-date-picker
                v-model="listStore.listParams.queryDate"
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
          :data="listStore.list"
          :max-height="maxHeight"
          :enum-map="enumMap"
          @handle-withdrawn="handleWithdrawn"
        />
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
