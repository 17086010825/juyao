<template>
  <div>
    <el-dialog v-if="data.visible && delay" v-model="visible" width="1200px" :before-close="onClose" title="新增">
      <el-tabs v-model="activeName" type="card" @tab-click="onTabClick">
        <el-tab-pane v-for="item in list" :key="item.id" :label="item.supplierName">
          <div class="bill">
            <div class="weight-line" />
            <div class="line" />
            <div ref="tableRef" class="hz-p-col10">
              <el-table
                :data="item.decorationMainCarryDetails"
                :cell-style="{
                  height: '100%',
                }"
                class="hz-house-table"
                border
              >
                <el-table-column type="index" width="70px" label="序号" fixed />
                <el-table-column prop="materialsCode" min-width="130px" label="编码" fixed />
                <el-table-column prop="materialsName" min-width="90px" label="名称" fixed />
                <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
                <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
                <el-table-column prop="thisTimeAmount" min-width="120px" label="本次提量">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.thisTimeAmount) }}
                  </template>
                </el-table-column>
                <el-table-column prop="unitPrice" min-width="90px" label="单价">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.unitPrice) }}
                  </template>
                </el-table-column>
                <el-table-column prop="amount" min-width="120px" label="金额">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.amount) }}
                  </template>
                </el-table-column>
                <el-table-column prop="remark" min-width="150px" label="备注">
                  <template #default="{ row }">
                    <el-input v-model="row.remark" placeholder="请输入" />
                  </template>
                </el-table-column>
              </el-table>
              <div class="material-total">
                <div>合计: {{ toFixedTwo(Number(item.totalAmount)) }}</div>
                <div>预付款: {{ toFixedTwo(Number(item.prepayAmount)) }}</div>
                <div>尾款: {{ toFixedTwo(Number(item.residueAmount)) }}</div>
              </div>
            </div>
            <div class="line" />

            <div class="material-bill-bottom flex hz-mt20">
              <div>供应商编码：{{ item.supplierCode }}</div>
              <div>供应商名称：{{ item.supplierName }}</div>
              <div>付款银行：{{ item.supplierBankName }}</div>
              <div>银行账号：{{ item.supplierCard }}</div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <div class="hz-pr30">
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onNext">确 定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { decorationMainPrepayGetSupplierByCarry } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { errorMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()
const visible = ref(false)
const emits = defineEmits(['close', 'complete'])
const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})
watchEffect(() => {
  visible.value = props.data.visible
})

const state = reactive({
  delay: false,
  tableData: [],
  list: [],
  activeName: '0', // 当前tab选项
})
const { delay, tableData, list, activeName } = toRefs(state)
async function getList() {
  const res = await decorationMainPrepayGetSupplierByCarry({
    dealCode,
    type,
    dealId,
  })
  if (res.code === 200) {
    this.list = res.data
    if (!state.list.length) {
      errorMessage('没有可供选择的供应商')
      emits('close')
    } else {
      state.delay = true
    }
  }
}
// 关闭弹窗
function onClose() {
  emits('close')
}
// 切换选项卡
function onTabClick(tab, event) {
  console.log(tab, event)
}

// 保存
function onNext() {
  console.log(state.list)
  emits('complete', state.list[Number(state.activeName)])
}
getList()
</script>

<style scoped lang="scss">
:deep(.el-dialog__body) {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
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
:deep(.el-table td),
:deep(.el-table td .cell) {
  height: 36px;
  line-height: 36px;
}
</style>
