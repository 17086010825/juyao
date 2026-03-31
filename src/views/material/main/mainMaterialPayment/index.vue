<!--
 * @Description: 主材物料付款单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:55:45
-->
<template>
  <div class="main-material-payment">
    <header class="header">
      <TitleBar>
        <template #title>主材物料付款单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="addFlag" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">新 增</el-button>
    </header>
    <div
      v-for="(item, index) in list.length ? list : [{}]"
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span
            class="ord"
            :class="checkOptions[item.isSettle === 1 && item.checkStatus === 4 ? 100 : item.checkStatus] || 'primary'"
            >NO.{{ (index + 1).toString().padStart(2, '0') }}</span
          >
          <span>
            <slot v-if="checkOptions[item.checkStatus]" name="header-check-status">
              <StatusBar
                :status="item.isSettle === 1 && item.checkStatus === 4 ? 100 : item.checkStatus"
                :options="checkOptions"
              >
                {{
                  (
                    checkStatusEnum.find(
                      (e) =>
                        String(e.code) ===
                        String(item.isSettle === 1 && item.checkStatus === 4 ? 100 : item.checkStatus)
                    ) || {}
                  ).name
                }}
              </StatusBar>
            </slot>
          </span>
        </div>
        <div class="btn-box hz-pr20">
          <el-button v-if="getHexAuth(item.buttonCode, 1024)" type="primary" @click="onCheckClick(item, 1)"
            >提 交</el-button
          >
          <!--行政经理审核-->
          <el-button v-if="getHexAuth(item.buttonCode, 2)" type="primary" @click="onCheck(item, 2)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 4)" type="warning" @click="onCheck(item, 6)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 8)" type="warning" @click="onCheck(item, 7)">反审核</el-button>
          <!--财务审核-->
          <el-button v-if="getHexAuth(item.buttonCode, 16)" type="primary" @click="onCheck(item, 3)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 32)" type="warning" @click="onCheck(item, 8)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 64)" type="warning" @click="onCheck(item, 10)">反审核</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 1)" type="danger" plain @click="onDestroy(item)"
            >作 废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 128)" type="success" @click="onCheckClick(item, 11)"
            >付款</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 256)" type="success" @click="onCheckClick(item, 4)"
            >付首款</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 512)" type="success" @click="onCheckClick(item, 5)"
            >付尾款</el-button
          >
        </div>
      </header>
      <div class="bill">
        <div class="flex hz-mt20">
          <div>单据日期: {{ item.submitTime || '-' }}</div>
          <div>单据编号: {{ item.paymentCode || '-' }}</div>
          <div>合同编号: {{ item.dealCode || '-' }}</div>
          <div>工程地址: {{ item.address || '-' }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10">
          <el-table :data="item.accDetailListVOList" class="hz-house-table" border>
            <el-table-column type="index" width="90px" label="序号" />
            <el-table-column prop="materialsCode" min-width="130px" label="编码" />
            <el-table-column prop="materialsName" min-width="90px" label="名称" />
            <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column prop="recNum" align="right" min-width="90px" label="供应商结算量">
              <template #default="{ row }">
                {{ toFixedTwo(row.recNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="AccPrice" min-width="90px" align="right" label="金额">
              <template #default="{ row }">
                {{ toFixedTwo(row.AccPrice) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="90px" label="备注" />
          </el-table>
        </div>
        <div class="material-total">
          <div>合计: {{ toFixedTwo(item.payableMoney) }}</div>
          <div>抹零: {{ toFixedTwo(item.wipeZeroMoney) }}</div>
          <div>扣款: {{ toFixedTwo(item.deductionMoney) }}</div>
          <div>应付: {{ toFixedTwo(item.payableMoney) }}</div>
          <div>预付款: {{ toFixedTwo(item.prepayMoney) }}</div>
          <div>尾款: {{ toFixedTwo(item.residueAmount) }}</div>
        </div>
        <div class="line" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.submitName || '-' }}</div>
          <div>行政经理审核: {{ item.managerName || '-' }}</div>
          <div>财务部审核: {{ item.financeName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>供应商编码：{{ item.supplierCode }}</div>
          <div>供应商名称：{{ item.supplierName }}</div>
          <div>付款银行：{{ item.supBankName }}</div>
          <div>银行账号：{{ item.supBankCard }}</div>
        </div>
      </div>
    </div>
    <!--   新增弹窗  -->
    <MainMaterialPaymentAddDialog
      v-if="dialog.visible && dialog.type === 0"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--   提交/付款 -->
    <MainMaterialPaymentChooseManagerDialog
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script setup lang="ts">
import useMaterialStore from '@/views/material/store'
import '@/views/material/styles/index.scss'
import { toFixedTwo } from '@/utils/utils'
import useHook from '.'
import { getHexAuth } from '@/utils/material/utils'
import MainMaterialPaymentAddDialog from '@/views/material/components/dialog/MainMaterialPaymentAddDialog.vue'
import MainMaterialPaymentChooseManagerDialog from '@/views/material/components/dialog/MainMaterialPaymentChooseManagerDialog.vue'
const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()
const { data, onCreated, getList, openAddDialog, onCheck, onDestroy, onCheckClick, complete, dialogChange, onClose } =
  useHook({
    dealId,
    dealCode,
    type,
  })
const { list, addFlag, dialog, checkStatusEnum, checkOptions } = toRefs(data)
</script>
