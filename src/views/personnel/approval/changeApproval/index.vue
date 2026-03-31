<!--
 * @Author: bowen
 * @Date: 2022-11-25 10:13:35
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-11 15:50:07
 * @Description: file content
-->
<script setup lang="ts">
import TableVue from './components/Table.vue'
import { useListStore } from './store/useListStore'
import useMessage from '@/hook/useMessage'
import RejectModalVue from '@/components/Reject/RejectModal.vue'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'

import useEnum from '@/hook/useEnum'

import { changeApprovalPass, changeApprovalReject } from '@/api/personnel'

const listStore = useListStore()
const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()

const rejectModal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: {
    version: null,
    recordId: null,
  },
})

// 日期配置框
const shortcuts = [
  {
    text: '近一周',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 7)
      return [start, end]
    },
  },
  {
    text: '近一月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 30)
      return [start, end]
    },
  },
  {
    text: '近三个月',
    value: () => {
      const end = new Date()
      const start = new Date()
      start.setTime(start.getTime() - 3600 * 1000 * 24 * 90)
      return [start, end]
    },
  },
]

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
 * @description: 通过
 * @param {*} row
 * @return {*}
 */
const handlePass = (row) => {
  messageBox('通过', () => changeApprovalPass({ recordId: row.recordId, version: row.version }), 'warning').then(() => {
    listStore.getList()
  })
}

/**
 * @description: 驳回
 * @param {*} form
 * @return {*}
 */
const handleReject = (form) => {
  const params = { content: form.content, recordId: rejectModal.data.recordId, version: rejectModal.data.version }
  messageBox('驳回', () => changeApprovalReject(params), 'warning').then(() => {
    listStore.getList()
    rejectModal.visible = false
  })
}

onMounted(() => {
  listStore.getList()
  initEnum()
  console.log(enumMap.value)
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
              <el-select v-model="listStore.listParams.userChangeType" class="jy-el-select">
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
                v-model="listStore.listParams.time"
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
          @handle-pass="handlePass"
          @handle-reject="
            (row) => {
              rejectModal.visible = true
              rejectModal.data = row
            }
          "
        />
      </template>
    </TableBox>
    <RejectModalVue
      :visible="rejectModal.visible"
      title="审批驳回"
      @reject="handleReject"
      @close="rejectModal.visible = false"
    />
  </div>
</template>

<style lang="scss" scoped></style>
