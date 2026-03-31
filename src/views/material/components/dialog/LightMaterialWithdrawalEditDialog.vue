<!--
 * @Description: 提料编辑
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-26 14:43:24
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 16:00:50
-->
<template>
  <div>
    <el-dialog :model-value="$props.data.visible" title="提料" width="1200px" :before-close="onClose">
      <main class="bill">
        <div class="weight-line" />
        <div class="line" />
        <div class="tableBox">
          <el-table :data="tableData" class="hz-house-table" :row-class-name="rowStyle" :max-height="500">
            <el-table-column type="index" width="50px" label="序号" fixed />
            <el-table-column prop="laborName" min-width="90px" label="工种" fixed />
            <el-table-column prop="descriptionCode" min-width="150px" fixed show-overflow-tooltip label="编码" />
            <el-table-column prop="descriptionName" min-width="120px" fixed show-overflow-tooltip label="名称" />
            <el-table-column prop="supplierName" min-width="90px" label="供应商" />
            <el-table-column prop="brand" min-width="90px" label="品牌" />
            <el-table-column prop="specification" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.specification || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="budgetNum" min-width="90px" label="预算量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.budgetNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="applyOtherNum" min-width="90px" label="已提量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.applyOtherNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="availableOtherNum" min-width="90px" label="可用量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.availableOtherNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="thisOtherNum" min-width="90px" label="本次提量">
              <template #default="{ row }">
                <!--                v-interage="2"-->
                <el-input v-model="row.thisOtherNum" />
              </template>
            </el-table-column>
            <el-table-column prop="remarks" min-width="200px" label="备注">
              <template #default="{ row }">
                <el-input v-model="row.remarks" :placeholder="`请填写备注${row.isBudget === 1 ? '(必填)' : ''}`" />
              </template>
            </el-table-column>
            <el-table-column min-width="90px" label="操作" fixed="right">
              <template #default="scope">
                <el-link type="danger" @click="onDelete(scope.row)">删 除</el-link>
              </template>
            </el-table-column>
          </el-table>
        </div>

        <div class="weight-line" />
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
import { decorationOtherDetermine } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/index.scss'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: { lightChainBucket_Data: storeData },
  // eslint-disable-next-line camelcase
  setLightChainBucket_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  dialogType: {
    type: [String, Number],
    required: true,
  },
  dialogData: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const emit = defineEmits(['close', 'add', 'addGoods', 'complete'])

const data = reactive({
  tableData: [], // 已选数据
})
const tableData = toRef(data, 'tableData')

function onCreated() {
  init()
}
onCreated()

function init() {
  // 回显
  data.tableData = [...(storeData.material || []), ...(storeData.budgetMaterial || [])]
}

function onClose() {
  emit('close')
}

function onAdd() {
  setLightChainBucket_Data({
    key: 'material',
    value: data.tableData.filter((e) => e.isBudget !== 1),
  })
  setLightChainBucket_Data({
    key: 'budgetMaterial',
    value: data.tableData.filter((e) => e.isBudget === 1),
  })
  emit('add')
}

function onDelete(row) {
  data.tableData.splice(data.tableData.indexOf(row), 1)
}

function onAddGoods() {
  setLightChainBucket_Data({
    key: 'material',
    value: data.tableData.filter((e) => e.isBudget !== 1),
  })
  setLightChainBucket_Data({
    key: 'budgetMaterial',
    value: data.tableData.filter((e) => e.isBudget === 1),
  })

  emit('addGoods')
}

async function onCommit() {
  let index = data.tableData.findIndex((e) => e.isBudget === 1 && !e.remarks)
  if (index !== -1) {
    return errorMessage(`超预算必须填写备注 提示:第${index + 1}行`)
  }
  index = data.tableData.findIndex((e) => !e.thisOtherNum || e.thisOtherNum === '0')
  if (index !== -1) {
    return errorMessage(`提料量不能为0 提示:第${index + 1}行`)
  }
  const queryData = data.tableData.map((e) => {
    if (e.isBudget !== 1 && e.thisOtherNum > e.availableOtherNum) {
      e.isBudget = 2
    }
    return e
  })
  const formData = {
    type,
    dealCode,
    decOtherBudDetail: queryData,
  } as any
  // 修改
  if (props.dialogType === 1) {
    formData.otherCode = props.dialogData.code
  }
  const res = await decorationOtherDetermine(formData)
  if (res.code === 200) {
    successMessage('保存成功')
    emit('complete')
  }
}

function rowStyle({ row }) {
  if (row.isBudget === 1) {
    return 'budget-active'
  }
  return ''
}
</script>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-left: 0 !important;
  padding-right: 0 !important;
  .dialog-footer {
    padding: 20px 30px;
    display: flex;
    .grow {
      padding-left: 20px;
      flex-grow: 1;
    }
  }
}
:deep(.budget-active .cell) {
  color: #ff3838 !important;
}
</style>
