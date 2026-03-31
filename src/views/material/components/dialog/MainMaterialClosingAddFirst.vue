<template>
  <div>
    <el-dialog v-model="visible" title="新增" width="1200px" :before-close="onClose">
      <div class="material-main">
        <div class="material-table-box">
          <div class="el-table">
            <el-table
              ref="tableRef"
              :data="tableData"
              class="hz-house-table"
              :max-height="500"
              row-key="recId"
              @selection-change="handleSelectionChange"
            >
              <el-table-column type="selection" fixed width="40px" />
              <el-table-column type="index" width="60px" fixed label="序号" />
              <el-table-column show-overflow-tooltip fixed prop="materialsCode" min-width="90px" label="编码" />
              <el-table-column show-overflow-tooltip prop="materialsName" min-width="90px" label="名称" />
              <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型" />
              <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
              <el-table-column show-overflow-tooltip prop="recPrice" min-width="90px" label="单价">
                <template #default="{ row }">
                  {{ row.recPrice || '-' }}
                </template>
              </el-table-column>
              <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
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
import { mainAccountsGetRecDetails } from '@/api/renovation'
import { deepClone } from '@hz_org/utils'
import useMaterialStore from '@/views/material/store'

const {
  globalData: { dealId, dealCode, type },
  state: { mainMaterialClosing_Data: materialData },
  // eslint-disable-next-line camelcase
  setMainMaterialClosing_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  dialogType: {
    type: [String, Number],
    default: 0,
  },
})

const emit = defineEmits(['close', 'complete'])

const tableRef = ref(null)

const data = reactive({
  initData: [],
  tableData: [],
  chooseTableData: [],
})
const { initData, tableData, chooseTableData } = toRefs(data)

const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})

onMounted(() => {
  getList()
})

async function getList() {
  const rows = materialData.material || []
  const queryData: any = {
    dealType: type,
    dealCode,
  }
  queryData.subType = props.dialogType
  if (queryData.subType) {
    console.log(deepClone(materialData))
    queryData.accountsId = materialData.updateInfo.id
  }
  const res = await mainAccountsGetRecDetails(queryData)
  if (res.code === 200) {
    data.tableData = res.data.accMatersVOList || []
    data.initData = deepClone(data.tableData) as any[]
    setMainMaterialClosing_Data({
      key: 'addInfo',
      value: {
        supplierId: res.data.supplierId,
        supplierName: res.data.supplierName,
      },
    })
    nextTick(() => {
      rows.forEach((e) => {
        const el = data.tableData.find((v) => v.recId === e.recId)
        if (el) {
          tableRef.value.toggleRowSelection(el, true)
        }
      })
      data.chooseTableData = rows
    })
  }
}

function onClose() {
  setMainMaterialClosing_Data('clear')
  emit('close')
}

function onCommit() {
  //  保存到缓存中
  setMainMaterialClosing_Data({
    key: 'material',
    value: data.chooseTableData,
  })
  emit('complete')
}

function handleSelectionChange(rows) {
  const arr = []
  rows.forEach((e) => {
    const el = data.chooseTableData.find((v) => v.recId === e.recId) || {}
    arr.push({
      ...e,
      ...el,
    })
  })
  const otherRows = data.chooseTableData.filter((e) => data.tableData.findIndex((v) => e.recId === v.recId) === -1)
  data.chooseTableData = [...arr, ...otherRows]
}

function onDelete(data) {
  data.chooseTableData.splice(
    data.chooseTableData.findIndex((e) => e.recId === data.recId),
    1
  )
  const el = data.tableData.find((e) => e.recId === data.recId)
  if (el) {
    tableRef.value.toggleRowSelection(el, false)
  }
}
</script>
