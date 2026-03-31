<!--
 * @Author: bowen
 * @Date: 2023-03-03 15:02:08
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-03 16:21:34
 * @Description: 登陆日志
-->
<script setup lang='ts'>
import TableVue from './components/Table.vue'
import { useListStore } from './store/useListStore'
import { adminLogout } from '@/api/backmanagement'
import useMessage from '@/views/house/newHouse/hooks/useMessage'
import useEnum from '@/hook/useEnum'
import useDate from '@/hook/useDate'

const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()
const { shortcuts } = useDate()

const listStore = useListStore()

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
 * @description: 删除
 * @param {*} row
 * @return {*}
 */
const handleLogout = (row) => {
  messageBox('登出', () => adminLogout(row), 'warning').then(() => {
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
    <TableBox :loading="listStore.listLoadingStatus" :total="listStore.listTotal" @current-change="handleCurrentChange">
      <template #header>
        <QueryBox :has-more="false" :has-add="false" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="姓名">
              <PeopleSearch ref="peopleSearchRef" v-model="listStore.listParams.userId" multiple @update:modelValue="v => {
                listStore.listParams.userId = v[v.length - 1]
              }" />
            </QueryItem>
            <QueryItem label="所属部门">
              <DeptSearch ref="deptSearchRef" v-model="listStore.listParams.deptIds" multiple @update:modelValue="v => {
                listStore.listParams.deptIds = v[v.length - 1]
              }" />
            </QueryItem>
            <QueryItem label="登录账号">
              <el-input v-model="listStore.listParams.userName" placeholder="模糊搜索" />
            </QueryItem>
            <QueryItem label="登录IP">
              <el-input v-model="listStore.listParams.ipAddress" placeholder="模糊搜索" />
            </QueryItem>
            <QueryItem label="终端类型">
              <el-select v-model="listStore.listParams.deviceType">
                <el-option v-for="item in enumMap['DeviceType']" :key="item.code" :label="item.label"
                  :value="item.code" />
              </el-select>
            </QueryItem>
            <QueryItem label="最后登录时间">
              <el-date-picker v-model="listStore.listParams.queryData" type="daterange" unlink-panels range-separator="至"
                start-placeholder="开始日期" end-placeholder="结束日期" :shortcuts="shortcuts" size="default" format="YYYY/MM/DD"
                value-format="YYYY-MM-DD" />
            </QueryItem>
            <!-- <QueryItem label="是否在线">
                                <el-select v-model="listStore.listParams.checkStatus">
                                  <el-option v-for="item in enumMap['HouseNewApplyStatusEnum']" :key="item.code" :label="item.label"
                                    :value="item.code" />
                                </el-select>
                              </QueryItem> -->
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <TableVue :data="listStore.list" :max-height="maxHeight" @handle-logout="handleLogout" />
      </template>
    </TableBox>
  </div>
</template>

<style scoped></style>
