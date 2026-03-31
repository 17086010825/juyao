<!--
 * @Description: 借款管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-01 16:08:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 13:22:33
-->
<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useState, useTable } from './hooks'
import TableVue from './components/Table.vue'
import { loanDelete, loanDestroy, loanStatus, noStatus } from '@/api/borrow'
import AddAndEditModal from './components/AddAndEditModal/index.vue'
import PayModalVue from './components/payModal/index.vue'
import useEnum from '@/hook/useEnum'
const { enumMap, initFinanceCheckStatusEnum } = useEnum()
initFinanceCheckStatusEnum()
const props = defineProps({
  selected: {
    type: Boolean,
    default: false,
  },
  hasAdd: { type: Boolean, default: true },
})
const emits = defineEmits(['handleRowClick'])
const modal = reactive({
  title: '',
  visible: false,
  status: 'add',
  data: {},
})
const payModal = reactive({
  title: '',
  visible: false,
  data: {},
})
const downParams = ref({
  checkStatus: '',
  loanNo: '',
  loanUserName: '',
  paymentMethod: '',
  paymentStatus: '',
  checkUserIdList: [],
  createByList: [],
  payPareeIdList: [],
  checkRepayment: 0,
  size: 10,
  current: 1,
})
const clearPeopleId = ref(false)
const { searchParams } = useState()
const {
  tableData,
  tableTotal,
  pageAmount,
  allAmount,
  isLoading,
  getTableList,
} = useTable()
getTableList(searchParams)

/**
 * @description:搜索
 * @return {*}
 */
const onSearch = () => {
  getTableList(searchParams)
}
/**
 * @description: 重置
 * @return {*}reset
 */
const onReset = () => {
  clearPeopleId.value = !clearPeopleId.value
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
  modal.title = '新增借款'
}
/**
 * @description: 修改
 * @param {*} row
 * @return {*}
 */
const handleEdit = (row) => {
  modal.visible = true
  modal.status = 'edit'
  modal.title = '编辑借款'
  modal.data = row
}
const handleDestroy = (row) => {
  ElMessageBox.confirm('确定作废此项?', '提示', {
    distinguishCancelAndClose: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      return loanDestroy(row) //  方法
    })
    .then((res: any) => {
      if (res.code === 200) {
        ElMessage({
          type: 'success',
          message: '作废成功!',
        })
        getTableList()
      }
    })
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
      return loanDelete(row) //  方法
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
      return loanStatus(row)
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
 * @description: 付款
 * @param {*} row
 * @return {*}
 */
const handlePay = (row) => {
  payModal.visible = true
  payModal.title = '付款'
  payModal.data = row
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
      return noStatus(row)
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

/**
 * @description: 详情
 * @param {*} row
 * @return {*}
 */
const handleDetail = (row) => {
  modal.visible = true
  modal.status = 'detail'
  modal.title = '查看借款详情'
  modal.data = row
}
// 是否是还款选择单据
watch(
  () => props.selected,
  (value) => {
    if (value) {
      searchParams.checkRepayment = value ? 1 : 0
      // 2:已付款
      searchParams.payStatus = 2
    }
  },
  {
    immediate: true,
  },
)
</script>

<template>
  <div>
    <TableBox
      :loading="isLoading"
      :total="tableTotal"
      :show-setting="false"
      show-export
      show-export-all
      :show-add="!selected"
      :sigle-btn="{
        tableName: '借款列表',
        len: 17,
      }"
      :all-btn="{
        fileName: '借款列表',
        type: 'capitalLoanExport',
        search: downParams,
      }"
    >
      <template #header>
        <QueryBox
          has-more
          :has-add="props.hasAdd"
          add-perm-name="capitalLoan:save"
          @search="onSearch"
          @reset="onReset"
          @add="handleAdd"
        >
          <template #show>
            <QueryItem label="借条编号" no-margin-bottom>
              <el-input
                v-model="searchParams.loanNo"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem label="借款姓名" no-margin-bottom>
              <el-input
                v-model="searchParams.loanUserName"
                type="text"
                placeholder="请输入"
              />
            </QueryItem>
            <QueryItem v-if="!selected" label="审核状态" no-margin-bottom>
              <el-select
                v-model="searchParams.checkStatus"
                placeholder="请选择"
                clearable
                class="w-full"
              >
                <el-option
                  v-for="item in enumMap['FinanceCheckStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="制单人">
              <PeopleSearch v-model="searchParams.createByList" />
            </QueryItem>
            <QueryItem label="付款人">
              <PeopleSearch v-model="searchParams.payPareeIdList" />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="审核人">
              <PeopleSearch v-model="searchParams.checkUserIdList" />
            </QueryItem>
            <QueryItem v-if="!selected" label="还款状态">
              <el-select
                v-model="searchParams.paymentStatus"
                class="w-full"
                placeholder="请选择"
                clearable
              >
                <el-option label="未还款" :value="1" />
                <el-option label="部分还款" :value="2" />
                <el-option label="已还款" :value="3" />
              </el-select>
            </QueryItem>
            <QueryItem label="借款类型">
              <el-select
                v-model="searchParams.loanType"
                class="w-full"
                clearable
              >
                <el-option label="员工借支" :value="1" />
                <el-option label="个人借款" :value="2" />
              </el-select>
            </QueryItem>
            <QueryItem label="还款方式">
              <el-select
                v-model="searchParams.paymentMethod"
                class="w-full"
                placeholder="请选择"
                clearable
              >
                <el-option label="工资" :value="1" />
                <el-option label="银行转账" :value="2" />
                <el-option
                  v-if="searchParams.loanType === 2"
                  label="报销费用"
                  :value="3"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="借款日期" :value-width="360">
              <el-date-picker
                v-model="searchParams.loanDate"
                type="daterange"
                range-separator="-"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                format="YYYY-MM-DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="付款时间" :value-width="360">
              <el-date-picker
                v-model="searchParams.payDate"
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
          :max-height="selected ? 300 : maxHeight"
          :selected="selected"
          @handle-edit="handleEdit"
          @handle-delete="handleDelete"
          @handle-destroy="handleDestroy"
          @handle-check="handleCheck"
          @handle-pay="handlePay"
          @handle-reverse="handleReverse"
          @handle-detail="handleDetail"
          @handle-row-click="(v) => emits('handleRowClick', v)"
        />
      </template>
      <template #footer>
        <div class="total-text">
          当前页合计：{{ pageAmount }}元，总计：{{ allAmount }}元
        </div>
      </template>
    </TableBox>
    <AddAndEditModal
      v-if="modal.visible"
      :visible="modal.visible"
      :title="modal.title"
      :type="modal.status"
      :data="modal.data"
      @close=";(modal.visible = false), (modal.data = {})"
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
.total-text {
  color: var(--el-text-color-primary);
  text-align: right;
  margin-bottom: 12px;
}
</style>
