<!--
 * @Description: 主材预付款单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <div class="mainMaterialAdvance">
    <TitleBar>
      <template #title>主材预付款单</template>
      <template #subtitle>({{ dealCode }})</template>
    </TitleBar>
    <el-button v-if="addButtonType" type="success" class="hz-ml20 hz-mb20" @click="openAdd">新 增</el-button>
    <div
      v-for="(item, index) in list.length ? list : [{ checkStatus: '' }]"
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="checkOptions[item.checkStatus]"
            >NO.{{ (index + 1).toString().padStart(2, '0') }}</span
          >
          <span>
            <slot name="header-check-status">
              <StatusBar :status="item.checkStatus" :options="checkOptions">
                {{ (checkStatusEnum.find((e) => String(e.code) === String(item.checkStatus)) || {}).label || '待提交' }}
              </StatusBar>
            </slot>
          </span>
        </div>
        <div class="btn-box hz-pr20">
          <el-button v-if="getHexAuth(item.buttonType, 2)" type="primary" @click="onCheck(item, 2)">提 交</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 16)" type="primary" @click="onCheck(item, 16)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 4)" type="danger" plain @click="onCheck(item, 4)"
            >整单作废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 32)" type="warning" @click="onCheck(item, 32)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 64)" type="warning" @click="onCheck(item, 64)">反审核</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 1024)" type="success" @click="onCheck(item, 1024)"
            >付首款</el-button
          >
        </div>
      </header>
      <div class="bill">
        <div class="flex hz-mt20">
          <div>单据日期: {{ timeFilter(item.submitTime) }}</div>
          <div>单据编号: {{ item.code || '-' }}</div>
          <div>合同编号: {{ item.dealCode || '-' }}</div>
          <div>工程地址: {{ item.address || '-' }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10">
          <el-table :data="item.decorationMainCarryDetails" class="hz-house-table" border>
            <el-table-column type="index" width="90px" label="序号" />
            <el-table-column prop="materialsCode" min-width="130px" label="编码" />
            <el-table-column prop="materialsName" min-width="120px" label="名称" />
            <el-table-column prop="brandName" min-width="90px" label="品牌" />
            <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column prop="thisTimeAmount" align="right" min-width="120px" label="本次提量">
              <template #default="{ row }">
                {{ toFixedTwo(row.thisTimeAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="unitPrice" min-width="90px" align="right" label="单价">
              <template #default="{ row }">
                {{ toFixedTwo(row.unitPrice) }}
              </template>
            </el-table-column>
            <el-table-column prop="amount" min-width="120px" align="right" label="金额">
              <template #default="{ row }">
                {{ toFixedTwo(row.amount) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="90px" label="备注" />
          </el-table>
          <div class="material-total">
            <div>合计金额:{{ toFixedTwo(item.totalAmount) }}</div>
            <div>预付款金额:{{ toFixedTwo(item.prepayAmount) }}</div>
            <div>尾款:{{ toFixedTwo(item.residueAmount) }}</div>
          </div>
        </div>
        <div class="line" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.submitName || '-' }}</div>
          <div>行政经理审核: {{ item.managerCheckName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>供应商编码：{{ item.supplierCode }}</div>
          <div>供应商名称：{{ item.supplierName }}</div>
          <div>付款银行：{{ item.supplierBankName }}</div>
          <div>银行账号：{{ item.supplierCard }}</div>
        </div>
      </div>
    </div>
    <!--    新增-->
    <MainMaterialAdvanceAddDialog
      v-if="(dialog.visible && dialog.type === 0) || dialog.type === 1"
      :data="dialog"
      @close="onClose"
      @complete="onNext"
    />
    <!--    选择预付款和银行弹窗-->
    <MainMaterialAdvanceChoose
      v-if="dialog.visible && dialog.type === 1"
      :data="dialog"
      @close="onPrev"
      @complete="saveFinished"
    />
    <!--   提交弹窗 选择行政经理-->
    <MainMaterialAdvanceCheck
      v-if="dialog.visible && dialog.type === 2"
      :data="dialog"
      @close="onClose"
      @complete="
        () => {
          onClose()
          getList()
        }
      "
    />
    <!--   付款弹窗 选择银行-->
    <MainMaterialAdvanceBank
      v-if="dialog.visible && dialog.type === 3"
      :data="dialog"
      @close="onClose"
      @complete="
        () => {
          onClose()
          getList()
        }
      "
    />
  </div>
</template>

<script setup lang="ts">
import { getHexAuth } from '../../../../utils/material/utils'
import '@/views/material/styles/index.scss'
import useMaterialStore from '../../store'
import useHook from '.'
import MainMaterialAdvanceChoose from '@/views/material/components/dialog/MainMaterialAdvanceChoose.vue'
import MainMaterialAdvanceAddDialog from '@/views/material/components/dialog/MainMaterialAdvanceAddDialog.vue'
import MainMaterialAdvanceCheck from '@/views/material/components/dialog/MainMaterialAdvanceCheck.vue'
import MainMaterialAdvanceBank from '@/views/material/components/dialog/MainMaterialAdvanceBank.vue'
import { timeFilter, toFixedTwo } from '@/utils/utils'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()
const {
  state,

  getList,
  openAdd,
  dialogChange,
  onClose,
  onNext,
  onPrev,
  saveFinished,
  onCheck,
} = useHook({ dealId, dealCode, type })

const { addButtonType, list, dialog, checkStatusEnum, checkOptions } = toRefs(state)

getList()
</script>

<style scoped lang="scss"></style>
