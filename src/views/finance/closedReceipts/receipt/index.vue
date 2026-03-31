<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import EditModal from './components/EditModal/index.vue'
import { auditDate, invalidAuditDate, unAuditDate } from '@/api/dataDocking'
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: new Map(),
})

const clearUserId = ref(false)

const {
  searchParams,
  collectionList,
  auditStatus,
  presellList,
  remoteMethodLoading,
  remoteMethod,
} = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
getTableList()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  clearUserId.value = !clearUserId.value
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
    }
  }
  getTableList()
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}

/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑'
  for (const key in row) {
    if (Object.prototype.hasOwnProperty.call(row, key)) {
      const element = row[key]
      modal.data.set(key, element)
    }
  }
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (id) => {
  ElMessageBox.confirm('是否作废此数据？', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return invalidAuditDate({ id }) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '删除成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      ElMessage({
        type: 'warning',
        message: '删除失败!',
      })
    })
}

/**
 * @description: 审核
 * @param {*} row
 * @return {*}
 */
const handleCheck = (row) => {
  ElMessageBox.confirm('确定审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      isLoading.value = true
      return auditDate({
        id: row.id,
        type: 3,
      })
    })
    .then((res) => {
      isLoading.value = false
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '审核成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      isLoading.value = false
    })
}

/**
 * @description: 反审核
 * @param {*} row
 * @return {*}
 */
const handleReverse = (row) => {
  ElMessageBox.confirm('确定反审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      isLoading.value = true
      return unAuditDate({
        id: row.id,
      })
    })
    .then((res) => {
      isLoading.value = false
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '反审核成功!',
        })
        getTableList()
      }
    })
    .catch(() => {
      isLoading.value = false
    })
}
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-add="false"
      show-export
      show-export-all
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox :has-more="true" @search="onSearch" @reset="onReset">
          <template #show>
            <QueryItem label="单据编号" no-margin-bottom>
              <el-input v-model="searchParams.sealCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="房源编码" no-margin-bottom>
              <el-input v-model="searchParams.houseCode" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="审核状态" no-margin-bottom>
              <el-select
                v-model="searchParams.checkStatus"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in auditStatus"
                  :key="item.value"
                  :label="item.lable"
                  :value="item.value"
                />
              </el-select>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="封盘人"> (替换成PeopleSearch组件) </QueryItem>
            <QueryItem label="封盘部门"> 替换成DeptSearch组件 </QueryItem>
            <QueryItem label="小区名称">
              <el-select
                v-model="searchParams.houseName"
                filterable
                remote
                placeholder="请选择"
                :remote-method="remoteMethod"
                :loading="remoteMethodLoading"
              >
                <el-option
                  v-for="item in presellList"
                  :key="item.code"
                  :label="item.name"
                  :value="item.name"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="流水编号" no-margin-bottom>
              <el-input v-model="searchParams.sealWater" placeholder="请输入" />
            </QueryItem>
            <QueryItem label="收款方式">
              <el-select
                v-model="searchParams.collectionMode"
                placeholder="请选择"
              >
                <el-option
                  v-for="item in collectionList"
                  :key="item.code"
                  :label="item.name"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="封盘日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.closeDate"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="审核日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.checkDate"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #default="{ maxHeight }">
        <TableVue
          :data="tableData"
          :max-height="maxHeight"
          @handle-edit="handleEdit"
          @handle-delete="handleDelete"
          @handle-check="handleCheck"
          @handle-reverse="handleReverse"
        />
      </template>
    </TableBox>
    <EditModal
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.status"
      :data="modal.data"
      :collection-list="collectionList"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          getTableList()
        }
      "
    />
  </div>
</template>

<style lang="scss" scoped></style>
