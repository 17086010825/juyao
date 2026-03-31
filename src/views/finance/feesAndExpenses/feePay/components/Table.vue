<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 19:30:37
 * @Description: 表格组件
-->
<script setup lang="ts">
import { useCostCode } from '../hooks'
import {
  costDetailList,
  getContractByDepId,
  seeCostDetailId,
  getRentStoreInfo,
} from '@/api/cost'
import { storeLeaseCollectionAndPaymentDocumentNoGet } from '@/api/shopRent'

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
  },
  type: { type: String, default: 'show' },
})

watch(
  () => props.type,
  async (val, oldVal) => {
    console.log(val)
    if (val === 'edit') {
      // } else if (val === 'copy') {
    }
  },
)

const emits = defineEmits(['handleRemove', 'addRow'])

const editForm = ref(props.data)
const addressList = ref([])

// 判断摊销展示状态
const amortizationShowStatus = computed(
  () => (row, typeName: '部门费用' | '装修费用') => {
    console.log(costCodeList.value, typeName, row)
    return (
      (
        costCodeList.value.find((v) => v.accountTitle === row.accountTitle) ||
        {}
      ).typeName === typeName
    )
    // return (costCodeList.value.find((v) => v.id === row.costVoucherConfigId) || {}).typeName === typeName
  },
)

const { costCodeList, getCostCode } = useCostCode()

const handleDeptFormat = async (deptRow) => {
  const res: any = await getRentStoreInfo(deptRow.id)
  const data = res.data || {}
  addressList.value = res.data || []
  console.log('🚀 ~ file: Table.vue:52 ~ addressList.value:', addressList.value)
}

/**
 * @description: 选择编码后，赋值其他
 * @return {*}
 */
const handleChangeDebitNumber = (scope) => {
  const index = scope.$index
  const row = scope.row
  const filter = costCodeList.value.filter(
    (v) => v.debitNumber === row.debitNumber,
  )
  const data = filter.map((v) => ({
    ...row,
    debitNumber: v.debitNumber,
    payeeName: v.payeeName,
    typeName: v.typeName,
    costVoucherConfigId: v.id,
    accountTitle: v.accountTitle,
    name: v.name,
  }))
  editForm.value[index] = data[0]
}

/**
 * @description:自定义行尾合计
 * @return {*}
 */
const getSummaries = ({ columns, data }) => {
  const sums = []
  columns.forEach((column, index) => {
    if (index === 0) {
      sums[index] = '合计'
      return
    }

    if (![9].includes(index)) {
      sums[index] = '-'
      return
    }

    const values = data.map((item) => Number(item[column.property]))
    if (!values.every((value) => Number.isNaN(value))) {
      sums[index] = values.reduce((prev, curr) => {
        const v = Number(curr.toFixed(4))
        if (!Number.isNaN(v)) {
          return Number(Number(prev || 0) + Number(curr || 0)).toFixed(4)
        } else {
          return prev
        }
      }, 0)
      sums[index] += ''
    } else {
      sums[index] = ''
    }
  })
  return sums
}

/**
 * @description: 门店地址变更
 * @param {*} code 门店地址code
 * @param {*} row table 行数据
 * @return {*}
 */
const handleAddress = (code, row) => {
  // 在list里找到对应的地址信息object
  const current = addressList.value.find((v) => v.contractCode === code)
  // 赋值
  row.contractCode = current.contractCode
  row.houseAddress = current.houseAddress
  row.isSelf = current.isSelf === 1
}

getCostCode()
watchEffect(() => {
  if (props.data) {
    editForm.value = props.data
  }
})
defineExpose({
  editForm,
})
</script>

<template>
  <el-table
    :data="type === 'edit' ? editForm : data"
    show-summary
    :summary-method="getSummaries"
  >
    <el-table-column type="index" label="序号" width="62" />
    <el-table-column prop="deptIdList" label="部门" min-width="155">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <DeptSearch
            has-format
            v-model="row.deptIdList"
            :placeholder="row.deptName"
            @format="handleDeptFormat"
          />
        </template>
        <div v-else>{{ row.deptName }}</div>
      </template>
    </el-table-column>

    <el-table-column prop="houseAddress" label="门店地址" min-width="150">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <el-select
            v-model="row.houseAddress"
            :disabled="addressList.length === 0"
            @change="(code) => handleAddress(code, row)"
          >
            <el-option
              v-for="item in addressList"
              :key="item.contractCode"
              :value="item.contractCode"
              :label="item.houseAddress"
            />
          </el-select>
        </template>
        <template v-else>{{ row.houseAddress }}</template>
      </template>
    </el-table-column>

    <el-table-column prop="summary" label="摘要" min-width="180">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <el-input v-model="row.summary" placeholder="请输入摘要" />
        </template>
        <template v-else>{{ row.summary }}</template>
      </template>
    </el-table-column>

    <el-table-column prop="imageUrl" label="图片" min-width="100">
      <template #default="{ row }">
        <ImageUpload
          v-if="row?.isEdit || type === 'edit'"
          :file-type="'cost_voucher'"
          :img-list="row.imageUrl"
          :max="1"
          width="70"
          height="70"
          @upload="(e) => (row.imageUrl = e)"
        />
        <ImageViewer
          v-else
          :height="70"
          :width="70"
          :img-list="row.imageUrl.map((e) => ({ url: e }))"
        />
      </template>
    </el-table-column>

    <el-table-column prop="debitNumber" label="编码" min-width="130">
      <template #default="scope">
        <template v-if="scope.row?.isEdit || type === 'edit'">
          <el-select
            v-model="scope.row.debitNumber"
            filterable
            placeholder="请选择"
            @change="handleChangeDebitNumber(scope)"
          >
            <el-option
              v-for="item in costCodeList"
              :key="item.debitNumber"
              :label="item.fnumber"
              :value="item.debitNumber"
            >
              {{
                `${item.debitNumber} -${item.name} -${item.typeName} -${item.accountTitle}`
              }}
            </el-option>
          </el-select>
        </template>
        <div v-else>{{ scope.row.debitNumber }}</div>
      </template>
    </el-table-column>

    <el-table-column prop="name" label="名称" min-width="190" />
    <el-table-column prop="typeName" label="类型" min-width="134" />
    <el-table-column prop="accountTitle" label="会计科目" min-width="98" />

    <el-table-column prop="amortizationStatus" label="摊销" min-width="98">
      <template #default="{ row }">
        <template v-if="type === 'edit'">
          <el-select
            v-if="amortizationShowStatus(row, '部门费用')"
            v-model="row.amortizationStatus"
            placeholder="请选择"
          >
            <el-option
              v-for="item in row.isSelf
                ? [{ code: 1, name: '自摊' }]
                : [
                    { code: 1, name: '自摊' },
                    { code: 2, name: '公摊' },
                  ]"
              :key="item.code"
              :label="item.name"
              :value="item.code"
            />
          </el-select>
          <span v-else-if="amortizationShowStatus(row, '装修费用')">公摊</span>
          <span v-else>自摊</span>
        </template>
        <template v-else>
          <span v-if="row.amortizationStatus === 1">{{ '自摊' }}</span>
          <span v-if="row.amortizationStatus === 2">{{ '公摊' }}</span>
        </template>
      </template>
    </el-table-column>

    <el-table-column prop="amount" label="金额(元)" min-width="128">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <el-input
            v-model="row.amount"
            v-number="2"
            placeholder="请输入金额"
          />
        </template>
        <div v-else>
          {{ row.amount ? Number(row.amount).toFixed(2) : row.amount }}
        </div>
      </template>
    </el-table-column>

    <el-table-column prop="name" label="操作" min-width="100" fixed="right">
      <template #header>
        <el-button
          v-if="type === 'edit'"
          type="primary"
          @click="emits('addRow')"
          >新增一行</el-button
        >
        <div v-else>操作</div>
      </template>
      <template #default="{ $index }">
        <div class="jy-table-operator-box">
          <el-link
            v-if="type === 'edit'"
            type="primary"
            @click="emits('handleRemove', $index)"
            >移除</el-link
          >
        </div>
      </template>
    </el-table-column>
  </el-table>
</template>

<style lang="scss" scoped>
:deep(.upload-wrap) {
  margin: 0 !important;
}
</style>
