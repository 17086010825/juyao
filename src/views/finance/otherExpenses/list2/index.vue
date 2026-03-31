<script setup lang="ts">
import { ElMessage, ElMessageBox } from 'element-plus'
import { useList } from './hook/useList'
import useTableColumns from '@/hook/useTableColumns'
import useEnum from '@/hook/useEnum'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { otherPayAudit, otherPaytheAudit } from '@/api/cost'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap, initFinanceCheckStatusEnum } = useEnum()
initFinanceCheckStatusEnum()
const {
  dataList,
  total,
  listQuery,

  currentChange,
  sizeChange,
  onSearch,
  getList,
  onReset,
  detailClick,
} = useList()

onErrorCaptured((e) => {
  console.log(e)
})

const maxHeight = ref(0)
const setMaxHeight = (h) => {
  nextTick(() => {
    maxHeight.value = unref(h)
  })
}

const setup = () => {
  initTableColumns('cost_voucher_other_payment')
  initEnum()
  onSearch()
}
const handleReverse = (row) => {
  ElMessageBox.confirm('确定反审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      otherPaytheAudit(row.id, row.version).then(() => {
        ElMessage.success('操作成功')
        onSearch()
      })
    })
    .catch(() => ({}))
}
const handleCheck = (row) => {
  ElMessageBox.confirm('确定审核此项?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      otherPayAudit(row.id, row.version).then(() => {
        ElMessage.success('操作成功')
        onSearch()
      })
    })
    .catch(() => ({}))
}
setup()
watchEffect(() => {
  const list = listQuery.value.deptList
  console.log(list)
  if (list.length) {
    if (list.length === 1) {
      listQuery.value.departmentId = list[0]
      listQuery.value.parDeptId = ''
    } else {
      listQuery.value.departmentId = list[list.length - 1]
      listQuery.value.parDeptId = list[list.length - 2]
    }
  } else {
    listQuery.value.departmentId = ''
    listQuery.value.parDeptId = ''
  }
})
</script>

<template>
  <div>
    <TableBox
      :columns="columnList"
      :show-add="false"
      :total="total"
      :current="listQuery.current"
      :size="listQuery.size"
      @ready="setMaxHeight"
      @current-change="currentChange"
      @size-change="sizeChange"
    >
      <template #header>
        <QueryBox @reset="onReset" @search="onSearch">
          <template #show>
            <QueryItem label="单据编号" no-margin-bottom>
              <el-input v-model="listQuery.voucherCode" placeholder="请输入" clearable />
            </QueryItem>
            <QueryItem label="纸质编号" no-margin-bottom>
              <el-input v-model="listQuery.voucherCodePaper" placeholder="请输入" clearable />
            </QueryItem>
            <QueryItem label="审核状态" no-margin-bottom>
              <el-select v-model="listQuery.checkStatus" style="width: 100%" placeholder="请选择" clearable>
                <el-option
                  v-for="item in enumMap['FinanceCheckStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </QueryItem>
            <QueryItem label="审核日期">
              <el-date-picker
                v-model="listQuery.checkDate"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
          </template>
          <template #hide>
            <QueryItem label="单据日期" :value-width="360">
              <el-date-picker
                v-model="listQuery.voucherDate"
                type="daterange"
                unlink-panels
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                size="default"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
              />
            </QueryItem>
            <QueryItem label="制单人">
              <el-input v-model="listQuery.createByName" placeholder="请输入" clearable />
            </QueryItem>
            <QueryItem label="费用金额">
              <el-input v-model="listQuery.amount" v-number="2" placeholder="请输入" clearable />
            </QueryItem>
            <QueryItem label="费用名称">
              <el-input v-model="listQuery.configName" placeholder="请输入" clearable />
            </QueryItem>
            <QueryItem label="费用部门">
              <DeptSearch v-model="listQuery.deptList" placeholder="请选择" />
            </QueryItem>
            <QueryItem label="摘要文字">
              <el-input v-model="listQuery.summary" placeholder="请输入" clearable />
            </QueryItem>
          </template>
        </QueryBox>
      </template>
      <el-table :data="dataList" :height="maxHeight">
        <el-table-column
          v-for="item in columnList.filter((v) => v.flagShow === 1)"
          :key="item.fieldName"
          :prop="item.fieldName"
          :label="item.fieldValue"
          :min-width="item.width || 100"
        >
          <template #default="{ row, $index }">
            <div v-if="'voucherCode' === item.fieldName">
              <el-link type="primary" @click="detailClick(row, $index)">{{ row[item.fieldName] }}</el-link>
            </div>
            <div v-else-if="'checkStatusName' === item.fieldName">
              <DotStatus
                v-if="enumMap['CheckStatusEnum']"
                :options="{
                  [enumMap['CheckStatusEnum'].find((e) => e.label === '待审核')?.code]: 'wait',
                  [enumMap['CheckStatusEnum'].find((e) => e.label === '已通过')?.code]: 'complete',
                }"
                :status="row.checkStatus"
              >
                {{ row.checkStatusName || '-' }}
              </DotStatus>
            </div>
            <div v-else-if="'paymentStatusName' === item.fieldName">
              <DotStatus
                v-if="enumMap['PaymentStatusEnum']"
                :options="{
                  [enumMap['PaymentStatusEnum'].find((e) => e.label === '待付款')?.code]: 'wait',
                  [enumMap['PaymentStatusEnum'].find((e) => e.label === '已付款')?.code]: 'complete',
                }"
                :status="row.paymentStatus"
              >
                {{ row[item.fieldName] ?? '-' }}
              </DotStatus>
            </div>
            <div v-else>
              {{ row[item.fieldName] ?? '-' }}
            </div>
          </template>
        </el-table-column>
        <el-table-column fixed="right" width="100px">
          <template #default="{ row }">
            <el-link v-show="row.checkStatus !== 3" type="primary" @click="handleCheck(row)"> 审核 </el-link>
            <el-link v-show="row.checkStatus === 3" type="primary" @click="handleReverse(row)"> 反审核 </el-link>
          </template>
        </el-table-column>
      </el-table>
    </TableBox>
  </div>
</template>

<style scoped lang="scss"></style>
