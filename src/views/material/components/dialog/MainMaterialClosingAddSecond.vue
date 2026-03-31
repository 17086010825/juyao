<template>
  <div>
    <el-dialog v-model="visible" title="新增" width="1200px" :before-close="onClose">
      <main class="bill">
        <div class="weight-line" />
        <div class="line" />
        <div class="tableBox">
          <el-table :data="tableData" class="hz-house-table el-table" :max-height="500">
            <el-table-column type="index" width="60px" fixed label="序号" />
            <el-table-column show-overflow-tooltip fixed prop="materialsCode" min-width="120px" label="编码" />
            <el-table-column show-overflow-tooltip prop="materialsName" min-width="90px" label="名称" />
            <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
            <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型">
              <template #default="{ row }">
                {{ row.goodsModel || '-' }}
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column prop="recNum" align="right" min-width="90px" label="送货数量">
              <template #default="{ row }">
                {{ toFixedTwo(row.recNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="accPrice" min-width="90px" label="金额">
              <template #default="{ row }">
                <el-input v-model="row.accPrice" v-interage="2" placeholder="请输入" />
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="remark" min-width="150px" label="备注">
              <template #default="{ row }">
                <el-input v-model="row.remark" />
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

<script lang="ts" setup>
import { deepClone } from '@hz_org/utils'
import { mainAccountsEdit, mainAccountsSave } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { errorMessage, successMessage } from '@/utils/message'
import '@/views/material/styles/chooseMaterialDialog.scss'
import { toFixedTwo } from '@/utils/utils'

const {
  globalData: { dealId, dealCode, type },
  state: { mainMaterialClosing_Data: materialData },
  // eslint-disable-next-line camelcase
  setMainMaterialClosing_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object as PropType<any>,
    required: true,
  },
  dialogType: {
    type: [String, Number],
    default: 0,
  },
})

const emit = defineEmits(['close', 'complete', 'add'])

const data = reactive({
  tableData: [],
  userInfo: {},
})
const { tableData, userInfo } = toRefs(data)

const visible = ref()
watchEffect(() => {
  visible.value = props.data.visibleonAdd
})

function onCreated() {
  getList()
}
onCreated()

function getList() {
  data.tableData = deepClone(materialData.material) as any
}

function onClose() {
  setMainMaterialClosing_Data('clear')
  emit('close')
}

function onCommit() {
  const flag = data.tableData.every((e, i) => {
    if (!e.accPrice) {
      errorMessage(`请输入第${i + 1}行的总金额`)
      return false
    }
    if (Number(e.accPrice || 0) > Number(e.recNum || 0) * Number(e.recPrice || 0)) {
      errorMessage(`第${i + 1}行单据的总金额不能大于${Number(e.recNum || 0) * Number(e.recPrice || 0)}元`)
      return false
    }
    return true
  })
  if (!flag) {
    return
  }
  const queryData: any = {
    dealCode,
    dealType: type,
  }
  // 判断是新增还是修改
  let request
  if (props.dialogType === 0) {
    request = mainAccountsSave
    queryData.decMainAccDetailSaveVOList = queryData.tableData.map((e) => ({
      ...e,
      recDetailId: e.recId,
    }))
  }
  if (props.dialogType === 1) {
    request = mainAccountsEdit
    queryData.id = materialData.updateInfo.id
    queryData.accountsCode = materialData.updateInfo.accountsCode
    queryData.supplierCode = materialData.updateInfo.supplierCode
    queryData.supplierName = materialData.updateInfo.supplierName
    queryData.accEditDetailVOList = data.tableData.map((e) => ({
      ...e,
      recDetailId: e.recId,
    }))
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
  setMainMaterialClosing_Data({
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
