<!--
 * @Description: 主材提料单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-01-17 16:48:40
-->
<template>
  <div v-loading="loading">
    <TitleBar>
      <template #title>主材提料单</template>
      <template #subtitle>({{ dealCode }})</template>
    </TitleBar>
    <el-button
      v-if="carryButton"
      class="hz-ml20 hz-mb20"
      type="success"
      @click="dialogChange({ visible: true, type: 1 }), (dialog.finalDetails.dialogType = 0)"
      >提 料</el-button
    >
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期:</div>
        <div>单据编号:</div>
        <div>合同编号:</div>
        <div>工程地址:</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="hz-p-col10 table-box">
        <el-table
          :data="tableData"
          :cell-style="supplierFlag ? colStyle : {}"
          class="hz-house-table"
          :height="maxHeight"
          border
        >
          <el-table-column type="index" width="90px" label="序号" />
          <el-table-column prop="AAAA" min-width="90px" label="编码" />
          <el-table-column prop="AAAA" min-width="90px" label="名称" />
          <el-table-column prop="AAAA" min-width="90px" label="供应商" />
          <el-table-column prop="AAAA" min-width="90px" label="品牌" />
          <el-table-column prop="AAAA" min-width="90px" label="规/型" />
          <el-table-column prop="AAAA" min-width="90px" label="单位" />
          <el-table-column prop="AAAA" min-width="120px" label="预算量" />
          <el-table-column prop="AAAA" min-width="120px" label="已提量" />
          <el-table-column prop="AAAA" min-width="120px" label="可用量" />
          <el-table-column prop="AAAA" min-width="120px" label="本次提量" />
          <el-table-column prop="AAAA" min-width="90px" label="单价" />
          <el-table-column prop="AAAA" min-width="90px" label="金额" />
          <el-table-column prop="AAAA" min-width="90px" label="备注" />
          <el-table-column prop="AAAA" min-width="90px" label="操作" />
        </el-table>
      </div>
      <div class="flex">
        <div>制单人: {{ '' }}</div>
        <div>工程文员审核: {{ '' }}</div>
        <div>行政经理审核: {{ '' }}</div>
      </div>
    </div>
    <div v-for="(item, index) in list" v-else :key="item.id" class="material_box hz-m-row20 hz-mb60">
      <header class="header">
        <div class="header-title">
          <span class="ord" :class="checkOptions[item.checkStatus]"
            >NO.{{ (index + 1).toString().padStart(2, '0') }}</span
          >
          <span class="header-check-status">
            <slot name="header-check-status">
              <StatusBar :status="item.checkStatus" :options="checkOptions">
                {{ (checkStatusEnum.find((e) => String(e.code) === String(item.checkStatus)) || {}).label }}
              </StatusBar>
            </slot>
          </span>
        </div>
        <el-button v-if="getHexAuth(item.buttonCode, 2)" type="primary" @click="submitClick(item)">提 交</el-button>
        <el-button v-if="getHexAuth(item.buttonCode, 256)" type @click="onUpdateClick(item)">修 改</el-button>
        <el-button v-if="getHexAuth(item.buttonCode, 512)" type="danger" plain @click="onDelAll(item)"
          >整单作废</el-button
        >
        <!--        文员审核-->
        <el-button v-if="getHexAuth(item.buttonCode, 4)" type="primary" @click="onClerkCheckClick(true, item)"
          >审 核</el-button
        >
        <el-button v-if="getHexAuth(item.buttonCode, 64)" type="warning" @click="onClerkCheckClick(false, item)"
          >反审核</el-button
        >
        <el-button v-if="getHexAuth(item.buttonCode, 8)" type="warning" @click="onClerkCheckClick('驳回', item)"
          >驳回</el-button
        >
        <!--        行政经理审核-->
        <el-button v-if="getHexAuth(item.buttonCode, 16)" type="primary" @click="onManagerCheck(true, item)"
          >审 核</el-button
        >
        <el-button v-if="getHexAuth(item.buttonCode, 128)" type="warning" @click="onManagerCheck(false, item)"
          >反审核</el-button
        >
        <el-button v-if="getHexAuth(item.buttonCode, 32)" type="warning" @click="onManagerCheck('驳回', item)"
          >驳回</el-button
        >
      </header>
      <div class="bill">
        <div class="flex">
          <div>单据日期:{{ item.submitTime }}</div>
          <div>单据编号:{{ item.code }}</div>
          <div>合同编号:{{ item.dealCode }}</div>
          <div>工程地址:{{ item.address }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10 table-box">
          <el-table
            :data="item.carryDetailVOList || []"
            class="hz-house-table"
            :row-class-name="supplierFlag ? '' : rowStyle"
            :cell-style="supplierFlag ? colStyle : {}"
            border
          >
            <el-table-column type="index" width="70px" label="序号" />
            <el-table-column prop="materialsCode" min-width="130px" label="编码" />
            <el-table-column prop="materialsName" min-width="110px" label="名称" />
            <el-table-column v-if="!supplierFlag" prop="supplierName" min-width="90px" label="供应商" />
            <el-table-column v-if="!supplierFlag" prop="brandName" min-width="90px" label="品牌" />
            <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column
              prop="budgetAmount"
              min-width="90px"
              :label="supplierFlag ? '应提量' : '预算量'"
              align="right"
            >
              <template #default="{ row }">
                {{ toFixedTwo(row.budgetAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="extractedAmount" min-width="110px" label="已提量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.extractedAmount) }}
              </template>
            </el-table-column>
            <el-table-column v-if="!supplierFlag" prop="availableAmount" min-width="110px" label="可用量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.availableAmount) }}
              </template>
            </el-table-column>
            <el-table-column prop="thisTimeAmount" min-width="120px" label="本次提量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.thisTimeAmount) }}
              </template>
            </el-table-column>
            <el-table-column v-if="supplierFlag" prop="receivingStatus" min-width="90px" label="收料状态">
              <template #default="{ row }">
                <DotStatus :options="{ 0: 'fail', 1: 'primary', 2: 'complete' }" :status="row.receivingStatus">
                  {{ row.receivingStatusName }}
                </DotStatus>
              </template>
            </el-table-column>
            <el-table-column v-if="supplierFlag" prop="receivingAmount" min-width="90px" label="已收料量" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.receivingAmount) }}
              </template>
            </el-table-column>
            <el-table-column
              v-if="supplierFlag"
              prop="waitReceivingNum"
              min-width="90px"
              label="待收料量"
              align="right"
            >
              <template #default="{ row }">
                {{ toFixedTwo(row.waitReceivingNum) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="90px" label="备注">
              <template #default="{ row }">
                {{ row.remark || '-' }}
              </template>
            </el-table-column>
          </el-table>
          <div class="total">合计: {{ toFixedTwo(item.totalAmount) }}</div>
        </div>

        <div class="line" />
        <div class="flex">
          <div>制单人: {{ item.submitName }}</div>
          <div>工程部文员审核: {{ item.clerkCheckName }}</div>
          <div>行政经理审核:{{ item.managerCheckName }}</div>
        </div>
      </div>
    </div>
    <!--   添加物料弹窗  1添加 3新增品相-->
    <MainMaterialPickingListAddDialog
      v-if="[1, 3].includes(dialog.type) && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="toSecondAdd"
    />
    <!--   选择物料弹窗  -->
    <MainMaterialPickingListChooseDialog
      v-if="dialog.type === 2 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @toAdd="toAdd"
      @toAddGoods="toAddGoods"
      @commit="onSave"
    />
    <!--  提交选择文员  -->
    <ChooseClerkDialog v-if="dialog.type === 4 && dialog.visible" :data="dialog" @close="onClose" @commit="onSubmit" />
    <!--  超预算审核 -->
    <MainMaterialPickingListCheckDialog
      v-if="dialog.type === 5 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @commit="onClerkCheck"
    />
  </div>
</template>

<script lang="ts" setup>
import '@/views/material/styles/billCard.scss'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import useHook from './index'
import { getHexAuth } from '@/utils/material/utils'
import { toFixedTwo } from '@/utils/utils'

import MainMaterialPickingListCheckDialog from '@/views/material/components/dialog/MainMaterialPickingListCheckDialog.vue'
import MainMaterialPickingListAddDialog from '@/views/material/components/dialog/MainMaterialPickingListAddDialog.vue'
import MainMaterialPickingListChooseDialog from '@/views/material/components/dialog/MainMaterialPickingListChooseDialog.vue'
import ChooseClerkDialog from '@/views/material/components/dialog/MainMaterialPickingListChooseClerkDialog.vue'
const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const {
  state,

  init,
  getManagerList,
  getClerkList,
  getList,
  dialogChange,
  onClose,
  toSecondAdd,
  toAdd,
  toAddGoods,
  saveMaterial,
  onSave,
  onUpdateClick,
  onDelete,
  submitClick,
  onSubmit,
  onClerkCheckClick,
  onClerkCheck,
  onDelAll,
  onManagerCheck,
} = useHook()

const {
  tableData,
  maxHeight,
  updateCode,
  list,
  supplierFlag,
  carryButton,
  clerkList,
  managerList,
  dialog,
  rowStyle,
  colStyle,
  checkStatusEnum,
  checkOptions,
} = toRefs(state)

init()
</script>

<style scoped lang="scss">
:deep(.budget-active .cell) {
  color: #ff3838 !important;
}
</style>
