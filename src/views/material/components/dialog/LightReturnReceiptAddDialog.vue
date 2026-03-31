<!--
 * @Description: 轻辅退料收款单 新增弹窗
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <div>
    <el-dialog
      v-if="$props.data.visible && delay"
      :model-value="$props.data.visible"
      width="1200px"
      :before-close="onClose"
      title="新增"
    >
      <el-tabs v-model="activeName" type="card" @tab-click="onTabClick">
        <el-tab-pane v-for="item in list" :key="item.id" :label="item.retreatCode + '/' + item.supplierName">
          <div class="bill">
            <div class="weight-line" />
            <div class="line" />
            <div ref="tableRef" class="hz-p-col10">
              <el-table :data="item.retPaymentDetailVos" class="hz-house-table" border>
                <el-table-column type="index" width="70px" label="序号" />
                <el-table-column prop="retreatCode" min-width="130px" label="退料单据编号" />
                <el-table-column prop="descriptionCode" min-width="130px" label="编码" />
                <el-table-column prop="descriptionName" min-width="90px" label="名称" />
                <el-table-column prop="specification" min-width="90px" label="规/型" />
                <el-table-column prop="unit" min-width="90px" label="单位" />
                <el-table-column prop="returnNum" min-width="90px" align="right" label="退料量">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.returnNum) }}
                  </template>
                </el-table-column>
                <el-table-column prop="price" min-width="90px" align="right" label="单价">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.price) }}
                  </template>
                </el-table-column>
                <el-table-column prop="amout" min-width="90px" align="right" label="金额">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.amout) }}
                  </template>
                </el-table-column>
                <el-table-column prop="remarks" min-width="150px" label="备注">
                  <template #default="{ row }">
                    {{ row.remarks || '-' }}
                  </template>
                </el-table-column>
              </el-table>
              <div class="material-total">
                <div>合计: {{ toFixedTwo(Number(item.totalAmount)) }}</div>
              </div>
            </div>
            <div class="line" />

            <div class="material-bill-bottom flex hz-mt20">
              <div>供应商编码:{{ item.supplierCode }}</div>
              <div>供应商名称:{{ item.supplierName }}</div>
              <div>收款银行:{{ item.bankName }}</div>
              <div>银行账号:{{ item.bankCode }}</div>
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
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import '@/views/material/styles/index.scss'

import { decorationOtherRetPaymentGetRetreat, decorationOtherRetPaymentSaveRetPayment } from '@/api/renovation'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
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
const { tableData, list, index, delay, activeName } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await decorationOtherRetPaymentGetRetreat({
    dealCode,
    type,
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
  data.index = tab.index
}

function onNext() {
  const resData = data.list.map((item) => {
    return {
      ...item,
      //
    }
  })
  decorationOtherRetPaymentSaveRetPayment({
    dealCode,
    type,
    dealId,
    otherRetPaymentVo: resData[data.index],
  }).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      emit('complete')
    }
  })
}
</script>

<style scoped lang="scss">
:deep() .el-dialog__body {
  padding-left: 0 !important;
  padding-right: 0 !important;
}
:deep() .el-input-number {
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
