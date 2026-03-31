<template>
  <div>
    <el-dialog v-model="visible" title="新增" class="dialog" width="1200px" :before-close="closeDialog">
      <Bill2 :has-footer="true" :sub-total="sumPrice">
        <template #content>
          <el-table ref="tableRef" :height="state.height" :border="true" :data="state.tableData">
            <el-table-column label="功能区域">
              <template #default="{ row }">
                {{ row.functionalAreaName }}
              </template>
            </el-table-column>
            <el-table-column label="序号" type="index" prop="a" width="70" />
            <el-table-column label="编码" prop="materialsCode" min-width="130" />
            <el-table-column label="名称" prop="name" min-width="120" />
            <el-table-column label="预算量" prop="budgetAmount" min-width="100">
              <template #default="{ row }">
                <!--                  v-interage="2"-->
                <el-input v-model="row.budgetAmount" :maxlength="2" />
              </template> </el-table-column
            >>
            <el-table-column label="应提量" prop="oughtAmount" min-width="100">
              <template #default="{ row }">
                <!--                  v-interage="2"-->
                <el-input v-model="row.oughtAmount" :maxlength="2" />
              </template> </el-table-column
            >>
            <el-table-column label="单价" prop="price" min-width="90">
              <template #default="{ row }">
                {{ Number(row.price).toFixed(2) }}
              </template>
            </el-table-column>
            <el-table-column label="金额" prop="subtotal" min-width="90" align="right">
              <template #default="{ row }">
                {{ Number((row.subtotal = row.price * row.budgetAmount)).toFixed(2) }}
              </template>
            </el-table-column>
            <el-table-column label="规/型" prop="specification" min-width="90" align="center">
              <div>-</div>
            </el-table-column>
            <el-table-column label="单位" prop="unit" min-width="90" />
            <el-table-column label="供应商" prop="supplierName" min-width="110" />
            <el-table-column label="品牌" prop="brand" min-width="80" show-overflow-tooltip />
            <el-table-column label="备注" prop="remark" min-width="200">
              <template #default="{ row }">
                <el-input v-model="row.remark" />
              </template>
            </el-table-column>
            <el-table-column v-slot="{ row }" label="操作" align="right" fixed="right">
              <el-link type="primary" @click="deleteClick(row)">删除</el-link>
            </el-table-column>
          </el-table>
        </template>
      </Bill2>
      <footer class="dialog-footer">
        <el-button type="success" style="background-color: #1aa259" @click="addClick">添 加</el-button>
        <div>
          <el-button @click="closeDialog">取 消</el-button>
          <el-button v-loading="loading" type="primary" :disabled="loading" @click="commit">确 定</el-button>
        </div>
      </footer>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { errorMessage } from '@/utils/message'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
const { SET_MAIN_BUDGET_DATA, state: storeState } = useMaterialStore()
const props = defineProps({
  dialog: {
    type: Object,
    default() {
      return {
        value: false,
      }
    },
  },
})
const visible = ref(props.dialog.visible)
watch(
  () => props.dialog.visible,
  (val) => {
    visible.value = val
  }
)
const enums: any = inject('enums')
const emits = defineEmits(['dialogChange', 'submit'])
const state = reactive({
  height: 350,
  tableData: [],
})

/**
 * @desc 关闭弹窗
 */
const closeDialog = () => {
  SET_MAIN_BUDGET_DATA('clear')
  emits('dialogChange', 'visible', false)
}
/**
 * @desc 提交
 */
const commit = () => {
  const flag = state.tableData.every((ele, index) => {
    if (!ele.budgetAmount || ele.budgetAmount <= 0) {
      errorMessage(`请输入第${index + 1}行的预算量`)
      return false
    }
    if (!ele.oughtAmount || ele.oughtAmount <= 0) {
      errorMessage(`请输入第${index + 1}行的应提量`)
      return false
    }
    return true
  })
  if (!flag) {
    return
  }
  const obj = {}
  state.tableData.forEach((data) => {
    if (!obj[data.functionalArea]) {
      obj[data.functionalArea] = []
    }
    obj[data.functionalArea].push(data)
  })
  SET_MAIN_BUDGET_DATA('clear')
  for (const key in obj) {
    SET_MAIN_BUDGET_DATA({
      key,
      value: obj[key],
    })
  }
  emits('submit')
}
/**
 * @desc 重新添加数据
 */
const addClick = () => {
  const obj = {}
  state.tableData.forEach((data) => {
    if (!obj[data.functionalArea]) {
      obj[data.functionalArea] = []
    }
    obj[data.functionalArea].push(data)
  })
  SET_MAIN_BUDGET_DATA('clear')
  for (const key in obj) {
    SET_MAIN_BUDGET_DATA({
      key,
      value: obj[key],
    })
  }
  emits('dialogChange', 'type', 0)
}
/**
 * @desc 删除
 */
const deleteClick = (data) => {
  state.tableData.splice(state.tableData.indexOf(data), 1)
}

const sumPrice = computed(() => {
  if (state.tableData.length) {
    return state.tableData.map((ele) => ele.budgetAmount * ele.price).reduce((f, el) => f + el)
  }
  return 0
})

const arr = []
const data = storeState.mainBudget_Data

for (const key in data) {
  const rows = data[key] || []
  rows.forEach((e) => {
    arr.push({
      ...e,
      // enums
      functionalArea: key,
      functionalAreaName: (enums.areaPullDownList.find((e) => e.code === key) || {}).name,
    })
  })
  state.tableData = arr
}
</script>

<style scoped lang="scss">
.dialog-footer {
  display: flex;
  justify-content: space-between;
}
</style>
