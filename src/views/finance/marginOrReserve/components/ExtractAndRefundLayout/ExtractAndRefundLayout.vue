<!--
 * @Author: bowen
 * @Date: 2022-09-22 09:38:49
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-23 08:34:54
 * @Description: file content
-->
<script setup lang="ts">
import useTableColumns from '../../../../../hook/useTableColumns'
import { useState, useTable } from './hooks'
import Table from './components/Table.vue'
import AddAndEditModal from './components/AddAndEditModal.vue'
const { columnList, initTableColumns } = useTableColumns()
const props = defineProps({
  page: {
    type: String,
    required: true,
  },
})
const modal = reactive({
  title: '',
  visible: false,
  type: 'add',
  data: {},
})

const clearDep = ref(false) // 清除部门筛选
const clearPeople = ref(false) // 清除人员

const {
  defaultParams,
  searchParams,
  codeEnum,
  userEnum,
  dateEnum,
  searchTypeEnum,
  chooseCheckStatus,
  choosePayStatus,
} = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } = useTable(
  {
    page: props.page,
  },
)

// initTableColumns(props.page === 'extract' ? 'bond_period' : 'bond_pay')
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
  clearDep.value = !clearDep.value
  clearPeople.value = !clearPeople.value
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = defaultParams()[key]
    }
  }
  getTableList()
}
/**
 * @description: 新增
 * @return {*}
 */
const handleAdd = () => {
  modal.visible = true
  modal.type = 'add'
  modal.title = '添加提取保证金/储备金'
}

/**
 * @description: 编辑
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.type = 'edit'
  modal.title = '编辑提取保证金/储备金'
  modal.data = row
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}
</script>

<template>
  <div>
    <TableBox
      :column-list="columnList"
      :total="tableTotal"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          :has-add="true"
          @add="handleAdd"
          @search="onSearch"
          @reset="onReset"
        >
          <template #show>
            <QueryItem label="搜索类型">
              <el-input v-model="searchParams.code" placeholder="请输入编号">
                <template #prepend>
                  <el-select
                    v-model="searchParams.codeType"
                    style="width: 115px"
                  >
                    <el-option
                      v-for="item in codeEnum"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </template>
              </el-input>
            </QueryItem>
            <QueryItem label="人员选择">
              <div class="searchbox" style="display: flex">
                <div class="input-group__prepend">
                  <el-select
                    v-model="searchParams.userType"
                    style="width: 115px"
                  >
                    <el-option
                      v-for="item in userEnum"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </div>
                (替换成PeopleSearch组件)
              </div>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="类型搜索">
              <el-select
                v-model="searchParams.bondType"
                style="min-width: 120px; width: 250px"
              >
                <el-option
                  v-for="item in searchTypeEnum"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="日期类型">
              <div class="searchbox" style="display: flex">
                <div class="input-group__prepend">
                  <el-select
                    v-model="searchParams.dateType"
                    style="width: 115px"
                  >
                    <el-option
                      v-for="item in dateEnum"
                      :key="item.value"
                      :label="item.label"
                      :value="item.value"
                    />
                  </el-select>
                </div>

                <el-date-picker
                  v-model="searchParams.date"
                  type="daterange"
                  range-separator="-"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  format="YYYY-MM-DD"
                  value-format="YYYY-MM-DD"
                />
              </div>
            </QueryItem>
            <QueryItem label="用户部门"> 替换成DeptSearch组件 </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #tableHeader>
        <el-button-group>
          <el-button
            class="no-border"
            :type="
              searchParams.checkStatus !== 2 && searchParams.checkStatus !== 3
                ? 'primary'
                : ''
            "
            @click="chooseCheckStatus('all', () => getTableList(searchParams))"
            >全部</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.checkStatus === 3 ? 'primary' : ''"
            @click="
              chooseCheckStatus('complete', () => getTableList(searchParams))
            "
            >已审核</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.checkStatus === 2 ? 'primary' : ''"
            @click="chooseCheckStatus('wait', () => getTableList(searchParams))"
            >待审核</el-button
          >
        </el-button-group>
        <el-divider direction="vertical" />
        <el-button-group>
          <el-button
            class="no-border"
            :type="
              searchParams.payStatus !== 2 && searchParams.payStatus !== 3
                ? 'primary'
                : ''
            "
            @click="choosePayStatus('all', () => getTableList(searchParams))"
            >全部</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.payStatus === 3 ? 'primary' : ''"
            @click="
              choosePayStatus('complete', () => getTableList(searchParams))
            "
            >已付款</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.payStatus === 2 ? 'primary' : ''"
            @click="choosePayStatus('wait', () => getTableList(searchParams))"
            >未付款</el-button
          >
        </el-button-group>
      </template>
      <template #default="{ maxHeight }">
        <Table
          :max-height="maxHeight"
          :data="tableData"
          :page="page"
          @refresh="getTableList"
          @handle-edit="handleEdit"
        />
      </template>
    </TableBox>
    <AddAndEditModal
      v-if="modal.visible"
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.type"
      :page="page"
      :data="modal.data"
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

<style lang="scss" scoped>
.searchbox {
  .input-group__prepend {
    background-color: var(--el-fill-color-light);
    :deep(.el-select) {
      .el-input__wrapper {
        border-top-left-radius: var(--el-border-radius-base);
        border-bottom-left-radius: var(--el-border-radius-base);
        border-top-right-radius: 0;
        border-bottom-right-radius: 0;

        box-shadow: 1px 0 0 0 var(--el-input-border-color) inset,
          0 1px 0 0 var(--el-input-border-color) inset,
          0 -1px 0 0 var(--el-input-border-color) inset;
      }
    }
  }
  :deep(.input-box) {
    min-width: 170px;
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
    border-top-right-radius: var(--el-border-radius-base);
    border-bottom-right-radius: var(--el-border-radius-base);
  }
  :deep(.el-input__wrapper) {
    border-top-left-radius: 0;
    border-bottom-left-radius: 0;
  }
}
</style>
