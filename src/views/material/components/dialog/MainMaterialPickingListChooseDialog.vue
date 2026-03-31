<template>
  <div>
    <el-dialog v-model="visible" title="提料" width="1200px" :before-close="onClose">
      <main class="bill">
        <div class="weight-line" />
        <div class="line" />
        <div class="tableBox hz-p-col10">
          <el-table :data="tableData" class="hz-house-table el-table" :height="500">
            <el-table-column type="index" width="50px" label="序号" />
            <el-table-column show-overflow-tooltip prop="materialsCode" min-width="140px" label="编码" />
            <el-table-column show-overflow-tooltip prop="materialsName" min-width="90px" label="名称" />
            <el-table-column show-overflow-tooltip prop="supplierName" min-width="90px" label="供应商" />
            <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
            <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column show-overflow-tooltip prop="budgetAmount" min-width="90px" label="预算量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.budgetAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="extractedAmount" min-width="90px" label="已提量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.extractedAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="availableAmount" min-width="90px" label="可用量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.availableAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="thisTimeAmount" min-width="150px" label="本次提量" align="right">
              <template #default="{ row }">
                <!--                <el-input-number v-if="row.isItemBudget === 1" v-model="row.thisTimeAmount" style="width: 100px;" class="hz-p0" :precision="2" :min="0" size="mini" />-->
                <el-input-number v-model="row.thisTimeAmount" style="width: 100px" class="hz-p0" :min="0" size="mini" />
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="unitPrice" min-width="90px" label="单价" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.unitPrice) }}
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="amount" min-width="90px" label="金额" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.amount) }}
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="remark" min-width="200px" label="备注">
              <template #default="{ row }">
                <el-input v-model="row.remark" placeholder="请输入备注" />
              </template>
            </el-table-column>
            <el-table-column fixed="right" show-overflow-tooltip min-width="90px" label="操作">
              <template #default="scope">
                <el-link type="primary" @click="onDelete(scope)">删 除</el-link>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="line" />
      </main>
      <div class="dialog-footer">
        <el-button type="success" @click="onAdd">添 加</el-button>
        <div class="grow">
          <el-button type="success" @click="onAddGoods">新增品项</el-button>
        </div>
        <el-button @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/chooseMaterialDialog.scss'
import { toFixedTwo } from '@/utils/utils'
import useMaterialStore from '@/views/material/store'
import { errorMessage } from '@/utils/message'
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
const emits = defineEmits(['close', 'commit', 'toAdd', 'toAddGoods'])
const { state: storeState, SET_MAIN_PICKING_DATA } = useMaterialStore()
const { mainPicking_Data: storeData } = storeState
const state = reactive({
  tableData: [],
})
const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})
const tableData = toRef(state, 'tableData')
getList()
function getList() {
  state.tableData = Object.values(storeData).flat()
}
// 关闭弹窗
function onClose() {
  SET_MAIN_PICKING_DATA('clear')
  emits('close')
}
// 提交
function onCommit() {
  const flag = state.tableData.every((e, index) => {
    if (!e.thisTimeAmount) {
      errorMessage(`请输入${index + 1}行的本次提量`)
      return false
    }
    if (!e.remark && e.remark !== 0) {
      if (e.thisTimeAmount > e.availableAmount || e.isItemBudget === 1) {
        errorMessage(`请输入${index + 1}行的注释`)
        return false
      }
    }
    return true
  })
  if (flag) {
    emits('commit', state.tableData)
  }
}
// 前往新增第一页继续添加物料
function onAdd() {
  const obj = {
    materialsCode: [],
    budgetDetailId: [],
  }
  state.tableData.forEach((data) => {
    if (data.isItemBudget === 1) {
      obj.materialsCode.push(data)
    } else {
      obj.budgetDetailId.push(data)
    }
  })
  SET_MAIN_PICKING_DATA('clear')
  for (const key in obj) {
    SET_MAIN_PICKING_DATA({
      key,
      value: obj[key],
    })
  }
  emits('toAdd', state.tableData)
}
// 前往新增品相
function onAddGoods() {
  emits('toAddGoods', state.tableData)
}
// 删除数据
function onDelete({ row }) {
  state.tableData.splice(state.tableData.indexOf(row), 1)
}
</script>

<style scoped lang="scss">
:deep(.el-input-number) {
  .el-input-number__decrease {
    display: none;
  }
  .el-input-number__increase {
    display: none;
  }
  .el-input__inner {
    text-align: left;
    padding: 0 0 0 10px;
  }
}
</style>
