<!--
 * @Description: 主材退料单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-24 08:49:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:55:57
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">主材退料单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="returnFlag" type="success" @click="onAdd">退料</el-button>
      </div>
    </header>
    <section v-for="(item, index) in refundList" :key="item.id" class="container">
      <TableBox header-border footer-border :has-footer="false" header-class="table-header" is-adapting-height>
        <template #header>
          <div class="btn-wrap">
            <div class="btn-wrap-left">
              <span class="status">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
              <DotStatus :has-dot="false" :options="dict.mainRefund" :status="item.status">
                {{ item.statusName || '待审核' }}
              </DotStatus>
            </div>
            <div class="btn-wrap-right">
              <el-button v-if="isEnable(2, item)" type="primary" @click="onSubmit(item)">提交</el-button>
              <el-button v-if="isEnable(256, item)" type="default" @click="onEdit(item)">修改</el-button>
              <el-button v-if="isEnable(16, item)" type="primary" @click="onPass(item)">审核</el-button>
              <el-button v-if="isEnable(32, item)" type="warning" @click="onReject(item)">驳回</el-button>
              <el-button v-if="isEnable(4, item)" type="danger" plain @click="setUnable(item)">整张作废</el-button>
              <el-button v-if="isEnable(64, item)" type="warning" @click="onReserve(item)">反审核</el-button>
            </div>
          </div>
          <div class="order-wrap">
            <div class="header-item">单据日期：{{ item.submitTime || '-' }}</div>
            <div class="header-item">单据编号：{{ item.returnCode || '-' }}</div>
            <div class="header-item">合同编号：{{ item.dealCode || '-' }}</div>
            <div class="header-item">工程地址：{{ item.address || '-' }}</div>
          </div>
        </template>
        <div ref="tableRef">
          <el-table border row-key="id" :data="item.returnDetailVOList || []" :max-height="300" class="hz-house-table">
            <el-table-column
              fixed
              type="index"
              :index="indexFormat"
              width="50"
              class-name="vertical-middle"
              label="序号"
              align="center"
            />
            <el-table-column fixed label="编码" min-width="130">
              <template #default="{ row }">{{ row.materialsCode || '-' }}</template>
            </el-table-column>
            <el-table-column label="名称" min-width="100">
              <template #default="{ row }">{{ row.materialsName || '-' }}</template>
            </el-table-column>
            <el-table-column prop="supplierName" label="供应商" min-width="100">
              <template #default="{ row }">{{ row.supplierName || '-' }}</template>
            </el-table-column>
            <el-table-column label="品牌" min-width="100">
              <template #default="{ row }">{{ row.brand || '-' }}</template>
            </el-table-column>
            <el-table-column label="供应商" min-width="100">
              <template #default="{ row }">{{ row.brand || '-' }}</template>
            </el-table-column>
            <el-table-column label="规/型" min-width="100">
              <template #default="{ row }">{{ row.specification || '-' }}</template>
            </el-table-column>
            <el-table-column label="单位" min-width="100">
              <template #default="{ row }">{{ row.goodsUnit || '-' }}</template>
            </el-table-column>
            <el-table-column label="收料量" min-width="100">
              <template #default="{ row }">{{ toFixedTwo(row.recNum) }}</template>
            </el-table-column>
            <el-table-column label="退料量" min-width="100" align="right">
              <template #default="{ row }">{{ toFixedTwo(row.returnNum) }}</template>
            </el-table-column>
            <el-table-column label="单价" min-width="100" align="right">
              <template #default="{ row }">{{ toFixedTwo(row.recPrice) }}</template>
            </el-table-column>
            <el-table-column label="金额" min-width="100" align="right">
              <template #default="{ row }">{{ toFixedTwo(row.returnMoney) }}</template>
            </el-table-column>
            <el-table-column prop="remark" label="备注" min-width="100">
              <template #default="{ row }">{{ row.remark || '-' }}</template>
            </el-table-column>
          </el-table>
          <div class="summary-wrap">
            <span>合计：</span>
            <span>{{ toFixedTwo(item.returnTotalAmount) }}</span>
          </div>
        </div>
        <template #contentFooter>
          <div class="images-box">
            <TitleBar v-if="item.returnImgUrls" :top-border="false" :bottom-border="false">
              <template #title>退料图片</template>
            </TitleBar>
            <div class="image-box">
              <ImageViewer :img-list="item.imageList" />
            </div>
          </div>
          <div class="footer-content">
            <div class="footer-item">制单人：{{ item.submitName || '-' }}</div>
            <div class="footer-item">工程部文员审核：{{ item.clerkCheckName || '-' }}</div>
          </div>
        </template>
      </TableBox>
    </section>

    <!-- 新增退料单-选择供应商 -->
    <MainStepOneRefundDialog
      v-if="mainStepOneRefundDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      @determine="handleCheckedSuppliers"
      @cancel="mainStepOneRefundDialog = false"
    />

    <!-- 新增退料单-step2选择物料 -->
    <MainStepTwoRefundDialog
      v-if="mainStepTwoRefundDialog"
      :type="dialogType"
      :budget-id="budgetId"
      :supplier-code="supplierCode"
      :data="dialogData"
      :deal-type="type"
      :deal-code="dealCode"
      :deal-id="dealId"
      @next="onNextAdd"
      @cancel="mainStepTwoRefundDialog = false"
    />

    <!-- 新增退料单-step3合并物料 -->
    <MainStepThreeRefundDialog
      v-if="mainStepThreeRefundDialog"
      :type="dialogType"
      :budget-id="budgetId"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      :supplier-code="supplierCode"
      :return-id="dialogData.returnId"
      @continueAdd="addStepTwo"
      @cancel="mainStepThreeRefundDialog = false"
      @submitAdd="onSubmitAdd"
    />

    <!-- 提交退料单，选择相应审核人(主材文员) -->
    <MainSubmitRefundDialog
      v-if="mainSubmitRefundDialog"
      :return-id="dialogData.returnId"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      @determine=";(mainSubmitRefundDialog = false), getList()"
      @cancel="mainSubmitRefundDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import useHook from '.'
import MainStepOneRefundDialog from '@/views/material/components/dialog/MainStepOneRefundDialog.vue'
import MainStepTwoRefundDialog from '@/views/material/components/dialog/MainStepTwoRefundDialog.vue'
import MainStepThreeRefundDialog from '@/views/material/components/dialog/MainStepThreeRefundDialog.vue'
import MainSubmitRefundDialog from '@/views/material/components/dialog/MainSubmitRefundDialog.vue'

import dict from '@/views/material/hooks/dict'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()
const {
  data,
  getList,
  onAdd,
  handleCheckedSuppliers,
  onSubmitAdd,
  addStepTwo,
  onNextAdd,
  onSubmit,
  onEdit,
  onPass,
  onReject,
  onReserve,
  setUnable,
  changeRefundStatus,
  isEnable,
  indexFormat,
} = useHook({ dealId, dealCode, type })
const {
  maxHeight,
  returnFlag,
  supplierCode,
  budgetId,
  refundList,
  tableData,
  dialogType,
  dialogData,
  mainStepOneRefundDialog,
  mainStepTwoRefundDialog,
  mainStepThreeRefundDialog,
  mainSubmitRefundDialog,
} = toRefs(data)
</script>

<style lang="scss" scoped>
.container {
  padding: 0 10px;
  margin-bottom: 15px;
}
header {
  padding: 12px 12px;
}
.bar-title-left {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  .reject-info {
    font-size: 12px;
    margin-left: 16px;
  }
}
.operate-bar {
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.container {
  .btn-wrap {
    width: 100%;
    padding: 16px 10px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #ccc;
    .btn-wrap-left {
      display: flex;
      justify-content: flex-start;
      align-items: center;
      .status {
        padding-right: 10px;
        height: 30px;
        font-size: 30px;
        font-family: Bahnschrift;
        color: #3370ff;
        line-height: 36px;
      }
    }
  }
  .order-wrap {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding: 20px 10px 10px 10px;
    .header-item {
      flex: 1;
    }
  }

  .summary-wrap {
    display: flex;
    justify-content: flex-end;
    padding: 6px;
    padding-right: 20px;
    background: #ecf2ff;
    border: 1px solid #b4caff;
    font-size: 14px;
    color: #3370ff;
    font-weight: bold;
    line-height: 22px;
  }

  .images-box {
    padding: 0 10px;
  }
}

:deep() {
  .vertical-middle {
    text-align: center;
    vertical-align: middle;
  }
  .hz-house-table th:first-child .cell {
    padding-left: 0px;
  }
  .table-box {
    padding-top: 0 !important;
    box-shadow: 0px 0px 10px 0px rgb(173 173 173 / 50%);
    border: 1px solid #dbdee9;
    padding-bottom: 0 !important;
  }
  .table-header {
    position: relative !important;
    display: inline-block !important;
    height: 100% !important;
  }
  .footer-content {
    border-top: 1px solid #515459 !important;
    height: 40px;
    line-height: 40px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 10px;
    .footer-item {
      flex: 1;
    }
  }
  .status-text .wait {
    padding: 6px 10px !important;
  }
  .footer-border .border {
    border: none !important;
  }
}
</style>
