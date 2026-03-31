<template>
  <div>
    <el-dialog title="新增" :visible="$props.data.visible" width="1200px" :before-close="onClose">
      <main class="bill">
        <div class="weight-line" />
        <div class="line" />
        <div class="tableBox">
          <el-table :data="tableData" class="hz-house-table el-table" :max-height="500">
            <el-table-column type="index" width="60px" fixed label="序号" />
            <el-table-column show-overflow-tooltip fixed prop="descriptionCode" min-width="90px" label="编码" />
            <el-table-column show-overflow-tooltip prop="descriptionName" min-width="90px" label="名称" />
            <el-table-column show-overflow-tooltip prop="brand" min-width="90px" label="品牌" />
            <el-table-column show-overflow-tooltip prop="specification" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.goodsModel || '-' }}
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="receivingNum" min-width="90px" label="送货数量">
              <template #default="{ row }">
                {{ row.receivingNum || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="amount" min-width="90px" label="金额">
              <template #default="{ row }">
                <!--                  v-interage="2"-->
                <el-input v-model="row.amount" placeholder="请输入" />
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="remarks" min-width="150px" label="备注">
              <template #default="{ row }">
                <el-input v-model="row.remarks" />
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
        <div class="grow" />
        <el-button @click="onClose">取 消</el-button>
        <el-button v-loading="loading" type="primary" :disabled="loading" @click="onCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { decorationOtherStatementSaveStatement } from '@/api/renovation'
import dict from '@/views/material/hooks/dict'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import '@/views/material/styles/chooseMaterialDialog.scss'

const {
  globalData: { dealId, dealCode, type },
  state: { lightClosing_Data: materialData },
  // eslint-disable-next-line camelcase
  setLightClosing_Data,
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

const emit = defineEmits(['close', 'complete', 'add'])

const data = reactive({
  tableData: [] as any,
  userInfo: {} as any,
})
const { tableData, userInfo } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

function getList() {
  data.tableData = deepClone(materialData.material)
}

function onClose() {
  emit('close')
}

function onCommit() {
  if (!data.tableData.length) {
    return errorMessage('数据不能为空')
  }
  const flag = data.tableData.every((ele, index) => {
    if (!ele.amount) {
      errorMessage(`请输入第${index + 1}行的金额并且金额必须大于0`)
      return false
    }
    return true
  })
  if (!flag) {
    return
  }
  const queryData: any = {
    dealCode,
    type,
    payAmount: data.tableData.reduce((c, n, i) => {
      return (c.amount || 0) * (c.price || 0) + (n.amount || 0) * (n.price || 0)
    }),
  }
  if (queryData.payAmount instanceof Object) {
    queryData.payAmount = (queryData.payAmount.amount || 0) * (queryData.payAmount.price || 0) || 0
  }
  // 判断是新增还是修改
  let request
  if (props.dialogType === 0) {
    request = decorationOtherStatementSaveStatement
    queryData.stateDetailList = data.tableData
  }
  if (props.dialogType === 1) {
    request = decorationOtherStatementSaveStatement
    queryData.stateDetailList = data.tableData
    queryData.otherCode = materialData.updateInfo.code
  }
  request(queryData).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      emit('complete')
    }
  })
}

function onDelete(scope) {
  data.tableData = data.tableData.filter((e) => e !== scope.row)
}

function onAdd() {
  setLightClosing_Data({
    key: 'material',
    value: data.tableData,
  })
  emit('add')
}
</script>

<style scoped lang="scss">
:deep(.el-input-number) {
  .el-input-number__decrease,
  .el-input-number__increase {
    display: none !important;
  }
  .el-input__inner {
    padding: 0 10px !important;
  }
}
</style>
