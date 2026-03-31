<!--
 * @Description: 隐号回拨
 * @Version: 1.0
 * @Author: bowen
 * @Date: 2023-01-31 10:31:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 16:27:23
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { shortcuts } from '@/utils/utils'
import TableVue from './components/Table.vue'
import PeopleSearchVue from '@/components/linkage/PeopleSearch.vue'
import useMessage from '@/hook/useMessage'
import {
  cancelBindHiddenNumber,
  delHiddenNumber,
  hiddenNumberCallBack,
} from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'
import { useListStore } from './store/useListStore'
import { getHttpPrefixUrl } from '@/utils/auth'

const store = useListStore()

const modal = reactive({
  title: '',
  visible: false,
})
const importModal = reactive({
  title: '',
  visible: false,
})
const bindModal = reactive({
  title: '',
  visible: false,
  id: '',
})
const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()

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

const handleTabChange = () => {
  store.getList()
}

const handleCallBack = async (row) => {
  await hiddenNumberCallBack(row)
  ElMessageBox.confirm(`电话号${row.tel}`, '绑定成功', {
    showCancelButton: false,
    showConfirmButton: false,
    center: true,
    type: 'success',
  })
}

store.getList()
initEnum()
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
      :show-setting="false"
      :loading="store.listLoadingStatus"
      :current="store.listParams.current"
      :size="store.listParams.size"
      :total="store.listTotal"
      @size-change="handleSizeChange"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          :has-add="false"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="隐号号码" width-percent="20%">
              <el-input v-model="store.listParams.tel" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="员工姓名" width-percent="20%">
              <PeopleSearchVue
                v-model="store.listParams.user"
                @update:model-value="
                  (values) =>
                    (store.listParams.userId = values[values.length - 1])
                "
              />
            </QueryItem>
            <QueryItem label="通话时间" width-percent="25%">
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
          :max-height="maxHeight"
          @handle-call-back="handleCallBack"
        />
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
