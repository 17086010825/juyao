<template>
  <div>
    <el-dialog title="新增" :model-value="$props.data.visible" width="1200px" :before-close="onClose">
      <div class="material-main">
        <div class="material-table-box">
          <div class="el-table">
            <el-table
              ref="tableRef"
              :data="tableData"
              class="hz-house-table"
              :max-height="500"
              row-key="reDetailId"
              @selection-change="handleSelectionChange"
              @select="onSelect"
            >
              <el-table-column type="selection" fixed width="40px" />
              <el-table-column type="index" width="60px" fixed label="序号" />
              <el-table-column show-overflow-tooltip fixed prop="descriptionCode" min-width="90px" label="编码" />
              <el-table-column show-overflow-tooltip prop="descriptionName" min-width="90px" label="名称" />
              <el-table-column show-overflow-tooltip prop="specification" min-width="90px" label="规/型">
                <template #default="{ row }">
                  {{ row.specification || '-' }}
                </template>
              </el-table-column>
              <el-table-column show-overflow-tooltip prop="unit" min-width="90px" label="单位" />
              <!--              <el-table-column show-overflow-tooltip prop="recPrice" min-width="90px" label="单价">-->
              <!--                <template v-slot="{row}">-->
              <!--                  {{ row.recPrice||'-' }}-->
              <!--                </template>-->
              <!--              </el-table-column>-->
              <el-table-column show-overflow-tooltip prop="brand" min-width="90px" label="品牌" />
              <!--              <el-table-column show-overflow-tooltip prop="remark" min-width="90px" label="联系人" />-->
              <el-table-column show-overflow-tooltip prop="remarks" min-width="90px" label="备注">
                <template #default="{ row }">
                  {{ row.remarks || '-' }}
                </template>
              </el-table-column>
            </el-table>
          </div>
        </div>
        <div class="aside-choose">
          <div class="header">已选择 ({{ chooseTableData.length }})</div>
          <div>
            <el-table :max-height="540" :data="chooseTableData" class="hz-house-table" border>
              <el-table-column prop="descriptionCode" show-overflow-tooltip min-width="90px" label="编码" />
              <el-table-column prop="descriptionName" show-overflow-tooltip min-width="90px" label="名称" />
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
import { decorationOtherStatementGetStatementDetail } from '@/api/renovation'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import '@/views/material/styles/addMaterialDialog.scss'
import { nextTick, onMounted, reactive, ref } from 'vue'

const {
  globalData: { dealId, dealCode, type },
  state: { lightClosing_Data: storeData },
  // eslint-disable-next-line camelcase
  setLightClosing_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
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

onMounted(() => {
  getList()
})

async function getList() {
  const queryData = {
    type,
    dealCode,
  }
  const res = await decorationOtherStatementGetStatementDetail(queryData)
  if (res.code === 200) {
    data.tableData = res.data || []

    const rows = storeData.material || []
    await nextTick(() => {
      data.tableData.forEach((ele) => {
        if (rows.findIndex((e) => e.reDetailId === ele.reDetailId) === -1) {
          if (data.chooseTableData.findIndex((e) => e.reDetailId === ele.reDetailId) === -1) {
            onDelete(ele)
          }
        } else {
          onAdd(ele)
        }
      })
      data.chooseTableData = rows
    })
  }
}

function onClose() {
  emit('close')
}

function onCommit() {
  //  保存到缓存中
  setLightClosing_Data({
    key: 'material',
    value: data.chooseTableData,
  })
  emit('complete')
}

function onSelect(row) {
  // -
}

function handleSelectionChange(rows) {
  data.tableData.forEach((data) => {
    const flag = rows.includes(data)
    if (flag) {
      onAdd(data)
    } else {
      if (data.chooseTableData.findIndex((e) => e.reDetailId === data.reDetailId) !== -1) {
        onDelete(data)
      }
    }
  })
}

function onAdd(data) {
  if (data.chooseTableData.findIndex((e) => e.reDetailId === data.reDetailId) === -1) {
    data.chooseTableData.push(data)
  }
  tableRef.value.toggleRowSelection(data, true)
}

function onDelete(data) {
  data.chooseTableData.splice(
    data.chooseTableData.findIndex((e) => e.reDetailId === data.reDetailId),
    1
  )
  tableRef.value.toggleRowSelection(data, false)
}
</script>

<style scoped lang="scss"></style>
