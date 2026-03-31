<!--主材验收单添加物料弹窗-->
<template>
  <div>
    <el-dialog v-model="visible" title="收料" width="1200px" :before-close="onClose">
      <div class="material-main">
        <div class="material-table-box">
          <div class="el-table">
            <el-table
              ref="tableRef"
              :data="tableData"
              class="hz-house-table"
              :max-height="500"
              row-key="carryDetailId"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" fixed width="40px" />
              <el-table-column type="index" width="60px" fixed label="序号" />
              <el-table-column show-overflow-tooltip fixed prop="materialsCode" min-width="90px" label="编码" />
              <el-table-column show-overflow-tooltip prop="materialsName" min-width="90px" label="名称" />
              <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
              <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型" />
              <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
              <el-table-column show-overflow-tooltip prop="budgetAmount" min-width="90px" label="预算量">
                <template #default="{ row }">
                  {{ row.budgetAmount || '-' }}
                </template>
              </el-table-column>
              <el-table-column show-overflow-tooltip prop="canRecNum" min-width="90px" label="可收量" />
              <el-table-column show-overflow-tooltip prop="carryNum" min-width="90px" label="已提量" />
              <el-table-column show-overflow-tooltip prop="remark" min-width="90px" label="备注">
                <template #default="{ row }">
                  {{ row.remark }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="aside-choose">
          <div class="header">已选择 ({{ chooseTableData.length }})</div>
          <div>
            <el-table :max-height="540" :data="chooseTableData" class="hz-house-table" border>
              <el-table-column prop="materialsCode" show-overflow-tooltip min-width="90px" label="编码" />
              <el-table-column prop="materialsName" show-overflow-tooltip min-width="90px" label="名称" />
              <el-table-column show-overflow-tooltip min-width="90px" label="操作">
                <template #default="scope">
                  <el-link type="primary" @click="onDelete(scope.row)">删 除</el-link>
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
      </div>
      <template #footer>
        <footer class="hz-pr30 hz-pt40">
          <el-button type="" @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onCommit">确 定</el-button>
        </footer>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { mainReceivingQueryMat } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/addMaterialDialog.scss'
import '@/views/material/styles/billCard.scss'
const {
  globalData: { dealId, dealCode, type },
  state: { mainReceiptMaterialCheck_Data: materialData },
  SET_MAIN_RECEIPT_SUPPLIER,
  // eslint-disable-next-line camelcase
  setMainReceiptMaterialCheck_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  suppliersEnum: {
    type: Array,
    required: true,
  },
  supplier: {
    type: [String, Number],
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const tableRef = ref(null)

const data = reactive({
  tableData: [],
  chooseTableData: [],
  dealId,
  dealCode,
  type,
})
const { tableData, chooseTableData } = toRefs(data)
const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})

onMounted(() => {
  getList()
})

async function getList() {
  const resData = {
    dealType: data.type,
    dealCode: data.dealCode,
    supplierCode: props.supplier,
    supplierId: (props.suppliersEnum.find((e: any) => e.code === props.supplier) || ({} as any)).supplierId,
  }
  console.log(props.suppliersEnum)
  const res = await mainReceivingQueryMat(resData)
  if (res.code === 200) {
    SET_MAIN_RECEIPT_SUPPLIER({
      supplierCode: res.data.supplierCode,
      supplierId: res.data.supplierId,
      supplierName: res.data.supplierName,
    })
    data.tableData = res.data.receivingDetailVOList
    const rows = materialData.material || []
    nextTick(() => {
      rows.forEach((e) => {
        tableRef.value.toggleRowSelection(
          data.tableData.find((v) => v.carryDetailId === e.carryDetailId),
          true
        )
      })
      data.chooseTableData = rows
      console.log(data.tableData, data.chooseTableData)
    })
  }
}

function onClose() {
  emit('close')
}

function onCommit() {
  //  保存到缓存中
  setMainReceiptMaterialCheck_Data({
    key: 'material',
    value: data.chooseTableData,
  })
  emit('complete')
}

function handleSelectionChange(rows) {
  // data.chooseTableData = rows
  data.tableData.forEach((data) => {
    const flag = rows.findIndex((e) => e.carryDetailId === data.carryDetailId)
    if (flag !== -1) {
      onAdd(data)
    } else {
      if (data.chooseTableData.findIndex((e) => e.carryDetailId === data.carryDetailId) !== -1) {
        onDelete(data)
      }
    }
  })
}

function onAdd(data) {
  if (data.chooseTableData.findIndex((e) => e.carryDetailId === data.carryDetailId) === -1) {
    data.chooseTableData.push(data)
  }
  tableRef.value.toggleRowSelection(data, true)
}

function onDelete(data) {
  data.chooseTableData.splice(
    data.chooseTableData.findIndex((e) => e.carryDetailId === data.carryDetailId),
    1
  )
  tableRef.value.toggleRowSelection(
    data.tableData.find((e) => e.carryDetailId === data.carryDetailId),
    false
  )
}
</script>

<style scoped lang="scss"></style>
