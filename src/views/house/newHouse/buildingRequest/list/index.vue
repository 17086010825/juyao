<script setup lang="ts">
import TableVue from './components/Table.vue'
import { useListStore } from './store/useListStore'
import useMessage from '@/views/house/newHouse/hooks/useMessage'
import useEnum from '@/hook/useEnum'
import { useRouter } from 'vue-router'
import {
  buildingRequestCancel,
  buildingRequestDelete,
  buildingRequestSubmit,
} from '@/api/house/newHouse/buildingRequest/list'
import { useJump } from '@/hook'

const router = useRouter()

const { messageBox } = useMessage()
const { enumMap, initEnum } = useEnum()
const { jumpQuery } = useJump()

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
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  router.push({ name: 'addBuilding' })
}

/**
 * @description: 删除
 * @param {*} row
 * @return {*}
 */
const handleDelete = (row) => {
  messageBox('删除', () => buildingRequestDelete(row), 'warning').then(() => {
    listStore.getList()
  })
}

/**
 * @description: 提交申请
 * @param {*} row
 * @return {*}
 */
const handleApplication = (row) => {
  messageBox('提交申请', () => buildingRequestSubmit(row), 'warning').then(
    () => {
      listStore.getList()
    },
  )
}

/**
 * @description: 撤销申请
 * @param {*} row
 * @return {*}
 */
const handleWithdrawalOfApplication = (row) => {
  messageBox('撤销申请', () => buildingRequestCancel(row), 'warning').then(
    () => {
      listStore.getList()
    },
  )
}

/**
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  jumpQuery('buildingRequestDetail', { id: String(row.id) })
}

onMounted(() => {
  listStore.getList()
  initEnum()
})
</script>

<template>
  <div>
    <TableBox
      :loading="listStore.listLoadingStatus"
      :total="listStore.listTotal"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="false"
          has-add
          add-name="添加申请"
          add-perm-name="houseNewsCreateApply:save"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="楼盘名称">
              <el-input
                v-model="listStore.listParams.villageName"
                placeholder="请输入楼盘名称"
              />
            </QueryItem>
            <QueryItem label="处理状态">
              <el-select v-model="listStore.listParams.checkStatus">
                <el-option
                  v-for="item in enumMap['HouseNewApplyStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>

      <template #default="{ maxHeight }">
        <TableVue
          :data="listStore.list"
          :max-height="maxHeight"
          @handle-delete="handleDelete"
          @handle-application="handleApplication"
          @handle-withdrawal-of-application="handleWithdrawalOfApplication"
          @handle-detail="handleDetail"
        />
      </template>
    </TableBox>
  </div>
</template>

<style lang="scss" scoped></style>
