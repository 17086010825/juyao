<!--
 * @Author: bowen
 * @Date: 2022-09-26 15:59:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:20:45
 * @Description: 表格组件
-->
<script setup lang="ts">
import { useCostCode } from '../hooks'
import useBank from '@/hook/useBank'
import useDialog from '@/hook/useDialog'
import BindPayee from '@/views/finance/otherExpenses/projectPayee/components/bindPayee.vue'
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  maxHeight: {
    type: Number,
  },
  type: { type: String, default: 'show' },
  id: { type: Number, default: null },
})
const emits = defineEmits(['handleRemove', 'addRow'])
const { openDialog, dialog, closeDialog } = useDialog()

const editForm = ref(props.data)

const { costCodeList, getCostCode } = useCostCode()
const { bankCardInfo: bankInfoList, getBankCardInfo: getBankInfoList } = useBank()
getBankInfoList()

/**
 * @description: 选择编码后，赋值其他
 * @return {*}
 */
const handleChangeDebitNumber = (scope) => {
  const index = scope.$index
  const row = scope.row
  const filter = costCodeList.value.filter((v) => v.fnumber === row.fnumber)
  const data = filter.map((v) => ({
    ...row,
    fnumber: v.fnumber,
    name: v.name,
    typeName: v.typeName,
    accountTitle: v.accountTitle,
    costVoucherConfigOtherId: v.id,
    costVoucherOtherId: props.id,
  }))
  editForm.value[index] = data[0]
  console.log(editForm.value[index])
  if (editForm.value[index]?.accountTitle === '2211.006') {
    console.log(1)
    openDialog('bindPayee', { form: editForm, index })
  }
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

    if (![7].includes(index)) {
      sums[index] = '-'
      return
    }

    const values = data.map((item) => Number(item[column.property]))
    if (!values.every((value) => Number.isNaN(value))) {
      sums[index] = values.reduce((prev, curr) => {
        const v = Number(curr.toFixed(2))
        if (!Number.isNaN(v)) {
          return Number(Number(prev || 0) + Number(curr || 0)).toFixed(2)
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

getCostCode()
watchEffect(() => {
  if (props.data) {
    editForm.value = props.data
  }
})
defineExpose({
  editForm,
})
const onChange = (row) => {
  const code = row.cardCode
  row.payeeAccount = unref(bankInfoList).find((e) => e.cardCode === code)?.bankMsg
}
</script>

<template>
  <el-table :data="type === 'edit' ? editForm : data" show-summary :summary-method="getSummaries">
    <el-table-column type="index" label="序号" width="62" />
    <el-table-column prop="deptIdList" label="部门" min-width="155">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <DeptSearch v-model="row.deptIdList" :placeholder="row.deptName" />
        </template>
        <div v-else>{{ row.deptName }}</div>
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
        <ImageViewer v-else :height="70" :width="70" :img-list="row.imageUrl.map((e) => ({ url: e }))" />
      </template>
    </el-table-column>

    <el-table-column prop="fnumber" label="编码" min-width="130">
      <template #default="scope">
        <template v-if="scope.row?.isEdit || type === 'edit'">
          <el-select
            v-model="scope.row.fnumber"
            filterable
            placeholder="请选择"
            @change="handleChangeDebitNumber(scope)"
          >
            <el-option
              v-for="item in costCodeList"
              :key="item.fnumber"
              :label="`${item.fnumber} -${item.name} -${item.typeName} -${item.accountTitle}`"
              :value="item.fnumber"
            >
              {{ `${item.fnumber} -${item.name} -${item.typeName} -${item.accountTitle}` }}
            </el-option>
          </el-select>
        </template>
        <div v-else>{{ scope.row.fnumber }}</div>
      </template>
    </el-table-column>

    <el-table-column prop="name" label="名称" min-width="190" />
    <el-table-column prop="typeName" label="类型" min-width="134" />
    <!--    <el-table-column prop="accountTitle" label="会计科目" min-width="98" />-->

    <el-table-column prop="amount" label="金额(元)" min-width="128">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <el-input v-model="row.amount" v-number="2" placeholder="请输入金额" />
        </template>
        <div v-else>
          {{ row.amount ? Number(row.amount).toFixed(2) : row.amount }}
        </div>
      </template>
    </el-table-column>

    <el-table-column prop="amount" label="银行信息" min-width="128">
      <template #default="{ row }">
        <template v-if="row?.isEdit || type === 'edit'">
          <el-select v-model="row.cardCode" filterable @change="onChange(row)">
            <el-option
              v-for="(item, index) in bankInfoList"
              :key="index"
              :value="item.cardCode"
              :label="item.bankMsg"
            />
          </el-select>
        </template>
        <div v-else>
          {{ row.payeeAccount }}
        </div>
      </template>
    </el-table-column>

    <el-table-column prop="name" label="操作" min-width="100" fixed="right">
      <template #header>
        <el-button v-if="type === 'edit'" type="primary" @click="emits('addRow')">新增一行</el-button>
        <div v-else>操作</div>
      </template>
      <template #default="{ $index }">
        <div class="jy-table-operator-box">
          <el-link v-if="type === 'edit'" type="primary" @click="emits('handleRemove', $index)">移除</el-link>
        </div>
      </template>
    </el-table-column>
  </el-table>
  <bindPayee v-if="dialog['bindPayee']" :row="dialog['row']" @close="closeDialog('bindPayee')" />
</template>

<style lang="scss" scoped></style>
