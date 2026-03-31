<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import { paymentDelete, paymentStatus } from '@/api/borrow'
import AddAndEditModalVue from './components/AddAndEditModal/index.vue'
import useEnum from '@/hook/useEnum'
const { enumMap, initFinanceCheckStatusEnum } = useEnum()
initFinanceCheckStatusEnum()
const modalFormRef = ref(null)
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: {},
})
const { searchParams } = useState()
const {
  tableData,
  tableTotal,
  isLoading,
  getTableList,
  pageAmount,
  allAmount,
} = useTable()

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
  for (const key in searchParams) {
    if (Object.prototype.hasOwnProperty.call(searchParams, key)) {
      searchParams[key] = null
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
  modal.status = 'add'
  modal.title = '新增还款'
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑还款'
  modal.data = row
}
/**
 * @description: 删除
 * @param {*} id
 * @return {*}
 */
const handleDelete = (row) => {
  ElMessageBox.confirm('确定删除此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return paymentDelete(row) //  方法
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
 * @param {*} id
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
      return paymentStatus(row)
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
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  modal.visible = true
  modal.status = 'detail'
  modal.title = '查看还款详情'
  modal.data = row
}
</script>

<template>
  <div>
    <TableBox :show-setting="false" :loading="isLoading" :total="tableTotal">
      <template #header>
        <QueryBox
          has-more
          has-add
          add-perm-name="capitalRepayment:save"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="借款姓名" no-margin-bottom>
              <el-input
                v-model="searchParams.loanUserName"
                class="w150"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="还款编号" no-margin-bottom>
              <el-input
                v-model="searchParams.repaymentNo"
                class="w150"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="审核状态" no-margin-bottom>
              <el-select
                v-model="searchParams.checkStatus"
                placeholder="请选择"
                clearable
              >
                <el-option
                  v-for="item in enumMap['FinanceCheckStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="借条编号">
              <el-input
                v-model="searchParams.loanNo"
                class="w150"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="还款方式">
              <el-select
                v-model="searchParams.paymentMethod"
                placeholder="请选择"
                clearable
              >
                <el-option label="工资" :value="1" />
                <el-option label="银行转账" :value="2" />
                <el-option label="报销费用" :value="3" />
              </el-select>
            </QueryItem>
          </template>

          <template #hide>
            <QueryItem label="还款日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.repayDate"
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
          @handle-detail="handleDetail"
        />
      </template>
      <template #footer>
        <div class="total-text">
          当前页合计：{{ pageAmount }}元，总计：{{ allAmount }}元
        </div>
      </template>
    </TableBox>

    <AddAndEditModalVue
      v-if="modal.visible"
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.status"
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
//操作按钮
.btn-text-box {
  .el-link {
    padding-left: 8px;
    padding-right: 8px;
    &:last-child {
      border-right: none;
      padding-right: 0;
    }
  }
}
.total-text {
  color: var(--el-text-color-primary);
  text-align: right;
  margin-bottom: 12px;
}
</style>
