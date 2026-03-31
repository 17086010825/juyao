<!--
 * @Author: bowen
 * @Date: 2022-09-22 13:30:43
 * @LastEditors: wudongyu
 * @LastEditTime: 2023-03-28 08:37:45
 * @Description: 支出保证金
-->
<script setup lang="ts">
import useTableColumns from '../../../../hook/useTableColumns'
import { useState, useTable } from './hooks'
import Table from './components/Table.vue'
import AddAndEditModal from './components/AddAndEditModal.vue'
import DetailModalVue from './components/DetailModal.vue'
import PayModalVue from './components/payModal/index.vue'
import useBank from '@/hook/useBank'
const { columnList, initTableColumns } = useTableColumns()

const {
  defaultParams,
  searchParams,
  codeEnum,
  userEnum,
  dateEnum,
  chooseCheckStatus,
  choosePayStatus,
} = useState()
const { tableData, tableTotal, listParams, isLoading, getTableList } =
  useTable()
const { bankCardInfo: bankList, getBankCardInfo: getBankList } = useBank()

const modal = reactive({
  title: '',
  visible: false,
  type: 'add',
  data: {},
})
const detailModal = reactive({
  title: '',
  visible: false,
  data: {},
})
const payModal = reactive({
  title: '支付',
  visible: false,
  data: {},
})
const clearDep = ref(false) // 清除部门筛选
const clearPeople = ref(false) // 清除人员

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
  modal.title = '添加保证金'
}

/**
 * @description: 编辑
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.type = 'edit'
  modal.title = '编辑保证金'
  modal.data = row
}

/**
 * @description: 详情
 * @return {*}
 */
const handleDetail = (row) => {
  detailModal.visible = true
  detailModal.title = row.bondType
  detailModal.data = row
}

/**
 * @description: 支付
 * @param {*} id
 * @return {*}
 */
const handlePay = (id: number) => {
  payModal.data = {
    id,
  }
  payModal.visible = true
}

const handleCurrentChange = (current) => {
  listParams.current = current
  getTableList()
}

const init = async () => {
  await getTableList()
  await getBankList()
}

init()
</script>

<template>
  <div>
    <TableBox
      :show-setting="false"
      show-toolbar
      :loading="isLoading"
      :total="tableTotal"
      @current-change="handleCurrentChange"
    >
      <template #header>
        <QueryBox
          :has-more="true"
          :has-add="true"
          add-perm-name="bondExpend:saveAndUpdate"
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
                <PeopleSearch
                  ref="peopleSearchRef"
                  v-model="searchParams.userIdList"
                />
              </div>
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="用户部门">
              <DeptSearch
                ref="deptSearchRef"
                check-strictly
                v-model="searchParams.deptIdList"
              />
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
            <QueryItem label="付款银行">
              <el-select
                v-model="searchParams.bankInfo"
                style="min-width: 115px; width: 250px"
              >
                <el-option
                  v-for="item in bankList"
                  :key="item.cardCode"
                  :label="item.bankMsg"
                  :value="item.cardCode"
                />
              </el-select>
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <template #toolbarLeft>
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
              searchParams.payStatus !== 1 && searchParams.payStatus !== 2
                ? 'primary'
                : ''
            "
            @click="choosePayStatus('all', () => getTableList(searchParams))"
            >全部</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.payStatus === 2 ? 'primary' : ''"
            @click="
              choosePayStatus('complete', () => getTableList(searchParams))
            "
            >已付款</el-button
          >
          <el-button
            class="no-border"
            :type="searchParams.payStatus === 1 ? 'primary' : ''"
            @click="choosePayStatus('wait', () => getTableList(searchParams))"
            >未付款</el-button
          >
        </el-button-group>
      </template>
      <template #default="{ maxHeight }">
        <Table
          :max-height="maxHeight"
          :data="tableData"
          @refresh="getTableList"
          @handle-edit="handleEdit"
          @handle-detail="handleDetail"
          @handle-pay="handlePay"
        />
      </template>
    </TableBox>
    <AddAndEditModal
      v-if="modal.visible"
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.type"
      :data="modal.data"
      @close="modal.visible = false"
      @after-modal-submit="
        () => {
          modal.visible = false
          getTableList()
        }
      "
    />
    <PayModalVue
      v-if="payModal.visible"
      :visible="payModal.visible"
      :title="payModal.title"
      :data="payModal.data"
      @close="payModal.visible = false"
      @after-modal-submit="
        () => {
          payModal.visible = false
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
