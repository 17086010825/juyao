<!--
 * @Description: 门店租赁合同
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 14:18:19
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useRouter } from 'vue-router'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { PERM } from '@/directives/permission/Perm'
import RentDialog from './dialog/RentDialog.vue'
import { storeLeasingDel, updateToExamine } from '@/api/shopRent'
import { useState, useTable } from './hooks'
import useJump from '@/hook/useJump'
import useEnum from '@/hook/useEnum'

const {
  portSupplierList,
  searchParams,
  searchState,
  signingDateString,
  defaultParams,
} = useState()
const {
  tableData,
  tableTotal,
  isLoading,
  getTableList,
  listParams,
  columnList,
  initColumns,
  requestColumnsChange,
} = useTable()
const router = useRouter()
const { initEnum, enumMap } = useEnum()
const { jumpQuery } = useJump()

initColumns()
getTableList()
initEnum()

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  listParams.current = 1
  getTableList(searchParams)
}

/**
 * @description: 重置
 * @return {*}
 */
const onReset = () => {
  Object.assign(searchParams, defaultParams())
  getTableList()
}
const rent = ref(false)

/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const openDialog = (type, row) => {
  if (row) {
    searchState.updateId = row.id
  }
  searchState.dialogType = type
  rent.value = true
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const deleteHandler = (row) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return storeLeasingDel(row.id, row.version)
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
    .catch()
}

// 审核
const checkHandler = (row) => {
  ElMessageBox.confirm('确定执行该操作？', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then((res) => {
      updateToExamine(row.id).then((re) => {
        if (re.code === 200) {
          ElMessage.success('审核成功')
          getTableList()
        }
      })
    })
    .catch()
}
// 跳转
const toDetail = (row) => {
  // views/rent/shopRent/detail.vue
  jumpQuery('shopRentDetail', { id: row.id, code: row.contractCode })
}

/**
 * @description: 分页
 * @param {*}
 * @return {*}
 */
const handleCurrentChange = (current: number) => {
  listParams.current = current
  getTableList()
}
const sizeChange = (size: number) => {
  listParams.current = 1
  listParams.size = size
  getTableList()
}

watch(
  () => searchParams.userIds,
  (nVal) => {
    console.log(nVal)
    const len = searchParams.userIds.length
    searchParams.depParentId = searchParams.userIds[len - 2]
    searchParams.depId = searchParams.userIds[len - 1]
  },
)
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :columns="columnList"
      :show-toolbar="true"
      :show-export="true"
      :show-export-all="true"
      :all-btn-prop="{
        fileName: '租赁合同',
        search: searchParams,
        type: 'storeLeaseExport',
      }"
      :single-btn-prop="{ tableName: '门店租赁', len: 29 }"
      :current="listParams.current"
      :size="listParams.size"
      @currentChange="handleCurrentChange"
      @size-change="sizeChange"
      @columnsChange="requestColumnsChange"
      @refreshColumn="initColumns"
    >
      <template #header>
        <QueryBox
          has-add
          :has-more="false"
          add-perm-name="shopRent:add"
          @search="onSearch"
          @reset="onReset"
          @add="openDialog('新增', {})"
        >
          <template #show>
            <QueryItem label="合同编号">
              <el-input
                v-model="searchParams.contractCode"
                placeholder="请输入合同编号"
                clearable
              />
            </QueryItem>
            <QueryItem label="甲方姓名">
              <el-input
                v-model="searchParams.firstParty"
                placeholder="请输入甲方姓名"
                clearable
              />
            </QueryItem>
            <QueryItem label="乙方所属部门">
              <DeptSearch ref="deptSearchRef" v-model="searchParams.userIds" />
            </QueryItem>
            <QueryItem label="签订日期">
              <el-date-picker
                v-model="searchParams.signingDates"
                type="daterange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="截止日期"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
        <el-radio-group
          v-model="searchParams.toExamineInter"
          @change="onSearch"
        >
          <el-radio-button
            v-for="item in enumMap['StoreCheckEnum']"
            :key="item.code"
            :label="item.code"
            >{{ item.label }}</el-radio-button
          >
        </el-radio-group>
      </template>
      <template #default="{ maxHeight }">
        <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
          <el-table-column width="55" label="序号" type="index" />
          <el-table-column
            v-for="item in columnList.filter((v) => v.flagShow === 1)"
            :key="item.fieldName"
            :min-width="item.width"
            :prop="item.fieldName"
            :label="item.fieldValue"
            :show-overflow-tooltip="item.fieldName === 'houseAddress'"
          >
            <template
              v-if="item.fieldName === 'contractCode'"
              #default="{ row }"
            >
              <el-link type="primary" @click="toDetail(row)">{{
                row.contractCode
              }}</el-link>
            </template>
            <template
              v-else-if="item.fieldName === 'toExamine'"
              #default="{ row }"
            >
              <DotStatus
                :status="row.toExamine"
                :options="{ 0: 'wait', 1: 'complete' }"
              >
                {{ !row.toExamine ? '待审核' : '已审核' }}
              </DotStatus>
            </template>
            <template v-else #default="{ row }">{{
              row[item.fieldName] || '-'
            }}</template>
          </el-table-column>
          <el-table-column
            prop="name"
            align="left"
            label="操作"
            min-width="160"
            fixed="right"
          >
            <template #default="{ row }">
              <div class="btn-text-box">
                <el-button
                  v-auth="[row.butPcPerm, PERM.edit]"
                  link
                  type="primary"
                  class="update-btn"
                  @click="openDialog('修改', row)"
                  >修改</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.delete]"
                  link
                  type="danger"
                  class="update-btn"
                  @click="deleteHandler(row)"
                  >删除</el-button
                >
                <el-button
                  v-auth="[row.butPcPerm, PERM.flow_adopt]"
                  link
                  type="success"
                  class="update-btn"
                  @click="checkHandler(row)"
                  >审核</el-button
                >
              </div>
            </template>
          </el-table-column>
        </el-table>
      </template>
    </TableBox>
    <!-- 新增编辑 -->
    <RentDialog
      v-if="rent"
      :update-id="searchState.updateId"
      :dialog-type="searchState.dialogType"
      @close="rent = false"
      @getList="getTableList"
    />
  </div>
</template>

<style lang="scss" scoped>
@import '@/style/table.scss';
:deep(.toolbar-setting) {
  margin-top: 9px;
}
</style>
