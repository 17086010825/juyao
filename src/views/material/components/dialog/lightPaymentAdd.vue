<!--
 * @Description: 主材物料付款单 新增弹窗
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-01 11:18:47
-->
<template>
  <div>
    <el-dialog
      v-if="$props.data.visible && delay"
      width="1200px"
      :model-value="$props.data.visible"
      :before-close="onClose"
      title="新增"
    >
      <el-tabs v-model="activeName" type="card" @tab-click="onTabClick">
        <el-tab-pane v-for="item in list" :key="item.id" :label="item.otherCode + '/' + item.supplierName">
          <div class="bill">
            <div class="weight-line" />
            <div class="line" />
            <div ref="tableRef" class="hz-p-col10">
              <el-table :data="item.decStatementList" class="hz-house-table" border>
                <el-table-column type="index" width="70px" label="序号" />
                <el-table-column prop="descriptionCode" min-width="130px" label="编码" />
                <el-table-column prop="descriptionName" min-width="90px" label="名称" />
                <el-table-column prop="specification" min-width="90px" label="规/型">
                  <template #default="{ row }">
                    {{ row.specification || '-' }}
                  </template>
                </el-table-column>
                <el-table-column prop="unit" min-width="90px" label="单位" />

                <el-table-column prop="thisReceivNum" min-width="120px" label="本次收料量">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.thisReceivNum) }}
                  </template>
                </el-table-column>
                <el-table-column prop="" min-width="90px" label="单价">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.price) }}
                  </template>
                </el-table-column>
                <el-table-column prop="amout" min-width="90px" label="金额">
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
                <div>预付款: {{ toFixedTwo(Number(item.prepayMoney)) }}</div>
                <div>尾款: {{ toFixedTwo(Number(item.residueAmount)) }}</div>
              </div>
            </div>
            <div class="line" />

            <div class="material-bill-bottom flex hz-mt20">
              <div>供应商编码:{{ item.supplierCode }}</div>
              <div>供应商名称:{{ item.supplierName }}</div>
              <div>付款银行:{{ item.payingBank }}</div>
              <div>银行账号:{{ item.bankCode }}</div>
            </div>
          </div>
        </el-tab-pane>
      </el-tabs>
      <template #footer>
        <div class="hz-pr30">
          <el-button plain type="primary" @click="openDeductions">抹零扣款</el-button>
          <el-button @click="onClose">取 消</el-button>
          <el-button type="primary" @click="onNext">确 定</el-button>
        </div>
      </template>
    </el-dialog>
    <el-dialog v-model:visible="showDeductions" title="抹零扣款" :before-close="onCancel" width="600px">
      <el-form ref="form" class="hz-pr30" label-width="100px">
        <el-form-item label-width="30px">
          <div class="title-box">
            <div>可输入最大金额{{ toFixedTwo((list[index] || {}).totalAmount) }}</div>
          </div>
        </el-form-item>
        <el-form-item label="抹零">
          <el-input v-model="erase" placeholder="请输入"><template #append>元</template></el-input>
        </el-form-item>
        <el-form-item label="扣款">
          <el-input v-model="deductions" placeholder="请输入"><template #append>元</template></el-input>
        </el-form-item>
      </el-form>
      <template #footer>
        <div class="plr32">
          <el-button @click="onCancel">取消</el-button>
          <el-button type="primary" @click="onDeductions(list[index])">确定</el-button>
        </div>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { decorationOtherPaymentGetPayToStatementDetail, decorationOtherPaymentSaveOtherPayment } from '@/api/renovation'
import '@/views/material/styles/index.scss'

import { reactive } from 'vue'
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
  erase: 0, // 抹零
  deductions: 0, //  扣款
  showDeductions: false,
  index: 0,
  delay: false,
  activeName: '0', // 当前tab选项
})
const { tableData, list, erase, deductions, showDeductions, index, delay, activeName } = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await decorationOtherPaymentGetPayToStatementDetail({
    dealCode,
    type,
    dealId,
  })
  if (res.code === 200) {
    data.list = res.data || []
    if (data.list.length) {
      data.list[data.index].roundAmount = data.erase = 0
      data.list[data.index].deductionAmount = data.deductions = 0
    }
    if (!data.list.length) {
      errorMessage('没有可供选择的结算单')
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
  decorationOtherPaymentSaveOtherPayment({
    decStatementVo: data.list[data.index],
    dealCode,
    type,
  }).then((res) => {
    if (res.code === 200) {
      successMessage('保存成功')
      emit('complete')
    }
  })
}

function onCancel() {
  data.showDeductions = false
  data.list[data.index].roundAmount = data.erase = 0
  data.list[data.index].deductionAmount = data.deductions = 0
}

function openDeductions() {
  data.showDeductions = true
  data.erase = data.list[data.index].roundAmount
  data.deductions = data.list[data.index].deductionAmount
}

function onDeductions(data) {
  if (data && Number(data.totalAmount) - Number(data.erase) - Number(data.deductions) < 0) {
    return errorMessage('抹零扣款需要小于应付金额,请重新输入!')
  }
  data.list[data.index].roundAmount = data.erase
  data.list[data.index].deductionAmount = data.deductions
  data.showDeductions = false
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
