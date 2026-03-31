<!--
 * @Description: 主材退料收款单 新增弹窗
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <div>
    <el-dialog v-if="data.visible && delay" v-model="visible" width="1200px" :before-close="onClose" title="新增">
      <el-tabs v-model="activeName" type="card" @tab-click="onTabClick">
        <el-tab-pane v-for="item in list" :key="item.id" :label="item.supplierName">
          <div class="bill">
            <div class="weight-line" />
            <div class="line" />
            <div ref="tableRef" class="hz-p-col10">
              <el-table :data="item.detailVOList" class="hz-house-table" border>
                <el-table-column type="index" width="70px" label="序号" fixed />
                <el-table-column prop="returnCode" min-width="130px" label="退料单据编号" fixed />
                <el-table-column prop="materialsCode" min-width="130px" label="编码" fixed />
                <el-table-column prop="materialsName" min-width="90px" label="名称" fixed />
                <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
                <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
                <el-table-column prop="recNum" min-width="140px" align="right" label="供应商结算量(退料)">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.recNum) }}
                  </template>
                </el-table-column>
                <el-table-column prop="recPrice" min-width="90px" align="right" label="单价">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.recPrice) }}
                  </template>
                </el-table-column>
                <el-table-column prop="accPrice" min-width="90px" align="right" label="金额">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.accPrice) }}
                  </template>
                </el-table-column>
                <el-table-column prop="remark" min-width="150px" label="备注">
                  <template #default="{ row }">
                    {{ row.remark || '-' }}
                  </template>
                </el-table-column>
              </el-table>
              <div class="material-total">
                <div>合计: {{ toFixedTwo(Number(item.returnMoney)) }}</div>
              </div>
            </div>
            <div class="line" />

            <div class="material-bill-bottom flex hz-mt20">
              <div>供应商编码:{{ item.supplierCode }}</div>
              <div>供应商名称:{{ item.supplierName }}</div>
              <div>收款银行:{{ item.supBankName }}</div>
              <div>银行账号:{{ item.supBankCard }}</div>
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

<script lang="ts" setup>
import '@/views/material/styles/index.scss'
import { returnPaymentGetReturnInfo, returnPaymentSave } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const data = reactive({
  tableData: [],
  list: [],
  index: 0,
  delay: false,
  activeName: '0', // 当前tab选项
})
const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})
const { tableData, list, index, delay, activeName } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await returnPaymentGetReturnInfo({
    dealCode,
    dealType: type,
    dealId,
  })
  if (res.code === 200) {
    data.list = res.data || []
    if (!data.list.length) {
      errorMessage('没有可供选择的退料单')
      emit('close')
    } else {
      data.delay = true
    }
  }
}

function onClose() {
  emit('close')
}

function onTabClick(tab, event) {
  console.log(tab, event)
  data.index = tab.index
}

function onNext() {
  const queryData = data.list.map((item) => {
    const {
      dealType,
      dealCode,
      supplierCode,
      supplierId,
      budgetId,
      budgetCode,
      returnId,
      returnCode,
      supplierName,
      supBankName,
      supBankId,
      supBankCard,
      returnMoney,
      address,
    } = item
    return {
      dealCode,
      dealId,
      dealType,
      supplierCode,
      supplierId,
      budgetId,
      budgetCode,
      returnId,
      returnCode,
      supplierName,
      supBankName,
      supBankId,
      supBankCard,
      returnMoney,
      address,
    }
  })
  returnPaymentSave(queryData[data.index]).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      emit('complete')
    }
  })
}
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
.title-box {
  padding-left: 40px;
  line-height: 38px;
  height: 38px;
  background: #fff7ee;
  border-radius: 2px;
  border: 1px solid #fdc588;
  color: #fc9324;
}
</style>
