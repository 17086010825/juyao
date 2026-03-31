<!--
 * @Description: 轻辅退料单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-27 10:16:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-09 11:02:38
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">轻辅退料单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button type="success" @click="onAdd">退料</el-button>
      </div>
    </header>
    <template v-if="refundList.length > 0">
      <section v-for="(item, index) in refundList" :key="item.id" class="container">
        <Bill2 :has-row-padding="false" has-border>
          <template #header>
            <div>
              <div class="btn-wrap">
                <div class="btn-wrap-left">
                  <span class="status">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
                  <DotStatus :has-dot="false" :options="dict.lightRefund" :status="item.state">
                    {{ item.stateName || '待审核' }}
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
                <div class="header-item">单据日期：{{ item.documentTime || '-' }}</div>
                <div class="header-item">单据编号：{{ item.otherCode || '-' }}</div>
                <div class="header-item">合同编号：{{ item.dealCode || '-' }}</div>
                <div class="header-item">工程地址：{{ item.site || '-' }}</div>
              </div>
            </div>
          </template>
          <template #content>
            <div ref="tableRef">
              <el-table
                border
                row-key="id"
                :data="item.decOtherRetreatDetailList || []"
                :max-height="300"
                class="hz-house-table"
              >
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
                  <template #default="{ row }">{{ row.descriptionCode || '-' }}</template>
                </el-table-column>
                <el-table-column label="名称" min-width="100">
                  <template #default="{ row }">{{ row.descriptionName || '-' }}</template>
                </el-table-column>
                <el-table-column label="品牌" min-width="100">
                  <template #default="{ row }">{{ row.brand || '-' }}</template>
                </el-table-column>
                <el-table-column label="供应商" min-width="100">
                  <template #default="{ row }">{{ row.supplierName || '-' }}</template>
                </el-table-column>
                <el-table-column label="规/型" min-width="100">
                  <template #default="{ row }">{{ row.specification || '-' }}</template>
                </el-table-column>
                <el-table-column label="单位" min-width="100">
                  <template #default="{ row }">{{ row.unit || '-' }}</template>
                </el-table-column>
                <el-table-column label="可退料量" min-width="100">
                  <template #default="{ row }">{{ toFixedTwo(row.receivNum) }}</template>
                </el-table-column>
                <el-table-column label="退料量" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.thisReturnNum) }}</template>
                </el-table-column>
                <el-table-column label="单价" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.price) }}</template>
                </el-table-column>
                <el-table-column label="金额" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="100">
                  <template #default="{ row }">{{ row.remarks || '-' }}</template>
                </el-table-column>
              </el-table>
              <div class="summary-wrap">
                <span>合计：</span>
                <span>{{ toFixedTwo(item.totalAmount) }}</span>
              </div>
            </div>
          </template>
          <template #footer>
            <div>
              <div>
                <TitleBar v-if="item.imageUrl" :top-border="false" :bottom-border="false">
                  <template #title>退料图片</template>
                </TitleBar>
                <div class="image-box">
                  <ImageViewer :img-list="item.imgList" />
                  <!--                  <FileUploadNew-->
                  <!--                    folder-name="material"-->
                  <!--                    up-load-fun-->
                  <!--                    :del="false"-->
                  <!--                    :add="false"-->
                  <!--                    :form="item"-->
                  <!--                    :photo-name="'imageList'"-->
                  <!--                    :cover="false"-->
                  <!--                    :max-num="15"-->
                  <!--                  />-->
                </div>
              </div>
              <div class="footer-content">
                <div class="footer-item">制单人：{{ item.stylistName || '-' }}</div>
                <div class="footer-item">工程部文员审核：{{ item.clerkName || '-' }}</div>
              </div>
            </div>
          </template>
        </Bill2>
      </section>
    </template>
    <template v-else>
      <div class="empty-content">暂无数据</div>
    </template>

    <!-- 新增退料单-选择供应商 -->
    <LightStepOneRefundDialog
      v-if="lightStepOneRefundDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      @determine="handleCheckedSuppliers"
      @cancel="lightStepOneRefundDialog = false"
    />

    <!-- 新增退料单-step2选择物料 -->
    <LightStepTwoRefundDialog
      v-if="lightStepTwoRefundDialog"
      :type="dialogType"
      :supplier-id="supplierId"
      :deal-type="type"
      :deal-code="dealCode"
      @next="onNextAdd"
      @cancel="lightStepTwoRefundDialog = false"
    />

    <!-- 新增退料单-step3合并物料 -->
    <LightStepThreeRefundDialog
      v-if="lightStepThreeRefundDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      :supplier-id="supplierId"
      :other-code="dialogData.otherCode"
      @continueAdd="addStepTwo"
      @cancel="lightStepThreeRefundDialog = false"
      @submitAdd="onSubmitAdd"
    />

    <!-- 提交退料单，选择相应审核人(轻辅文员) -->
    <LightSubmitRefundDialog
      v-if="lightSubmitRefundDialog"
      :other-code="dialogData.otherCode"
      :deal-id="dealId"
      :deal-code="dealCode"
      :deal-type="type"
      :clerk-list="dialogData.clerkList"
      @determine=";(lightSubmitRefundDialog = false), getList()"
      @cancel="lightSubmitRefundDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import LightStepOneRefundDialog from '@/views/material/components/dialog/LightStepOneRefundDialog.vue'
import LightStepTwoRefundDialog from '@/views/material/components/dialog/LightStepTwoRefundDialog.vue'
import LightStepThreeRefundDialog from '@/views/material/components/dialog/LightStepThreeRefundDialog.vue'
import LightSubmitRefundDialog from '@/views/material/components/dialog/LightSubmitRefundDialog.vue'

import { showBtnHandler } from '@/views/material/hooks'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const data = reactive({
  addBtnVisible: 0,
  supplierCode: '', // 供应商code
  supplierId: '', // 供应商Id
  budgetId: '', // 预算单id
  refundList: [],
  tableData: [],
  dialogType: '',
  dialogData: {},
  lightStepOneRefundDialog: false, // 新增退料 step1(选择供应商)
  lightStepTwoRefundDialog: false, // 新增退料 step2
  lightStepThreeRefundDialog: false, // 新增退料 step3
  lightSubmitRefundDialog: false, // 提交操作，选择轻辅文员(审核人)
})
const {
  addBtnVisible,
  supplierCode,
  supplierId,
  budgetId,
  refundList,
  tableData,
  dialogType,
  dialogData,
  lightStepOneRefundDialog,
  lightStepTwoRefundDialog,
  lightStepThreeRefundDialog,
  lightSubmitRefundDialog,
} = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = { type, dealCode }
  const res = await api.lightRefundBudgetList(params)
  if (res.code === 200) {
    const resData = res.data || {}
    data.addBtnVisible = resData.buttonTL || 0
    data.refundList = (resData.decorationOtherRetreatVos || []).map((v) => {
      const imageList = (v.imageUrl || []).map((image) => ({
        fullUrl: image,
      }))
      return { ...v, imageList }
    })
  }
}

function onAdd() {
  data.dialogType = 'step1'
  data.lightStepOneRefundDialog = true
}

function handleCheckedSuppliers(row) {
  data.lightStepOneRefundDialog = false
  data.dialogType = 'firstAdd'
  data.supplierId = row.supplierId
  data.lightStepTwoRefundDialog = true
}

function onSubmitAdd() {
  data.lightStepTwoRefundDialog = false
  data.lightStepThreeRefundDialog = false
  getList()
}

function addStepTwo() {
  data.dialogType = 'continueAdd'
  data.lightStepThreeRefundDialog = false
  data.lightStepTwoRefundDialog = true
}

function onNextAdd(record: any = {}) {
  data.dialogType = record.type
  data.lightStepTwoRefundDialog = false
  data.lightStepThreeRefundDialog = true
}

function onSubmit(row) {
  data.dialogData = {
    otherCode: row.otherCode,
    clerkList: row.jobList,
  }
  data.lightSubmitRefundDialog = true
}

function onEdit(row) {
  data.supplierCode = row.supplierCode // 供应商编码
  data.supplierId = row.supplierId // TODO: supplierId返回null
  data.dialogData = { otherCode: row.otherCode }
  data.dialogType = 'edit'
  data.lightStepThreeRefundDialog = true
}

function onPass(row) {
  changeRefundStatus(row.otherCode, 4, '是否确认审核通过')
}

function onReject(row) {
  changeRefundStatus(row.otherCode, 5, '是否确认进行驳回操作')
}

function onReserve(row) {
  changeRefundStatus(row.otherCode, 6, '是否确认进行反审核操作')
}

function setUnable(row) {
  changeRefundStatus(row.otherCode, 3, '是否确认整单作废')
}

function changeRefundStatus(otherCode, clickType, title) {
  ElMessageBox.confirm(`${title}?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const params = {
        otherCode,
        clickType,
        dealCode,
        type,
      }

      const res = await api.lightRefundChangeStatus(params)
      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function isEnable(number, row) {
  return showBtnHandler(number, row.buttonType)
}

function indexFormat(index) {
  return index + 1
}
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
.empty-content {
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #ccc;
  margin: 0 10px;
  font-size: 14px;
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

  .image-box {
    padding: 0 10px;
  }
}

:deep() {
  .footer-title {
    padding: 0;
  }
  .vertical-middle {
    text-align: center;
    vertical-align: middle;
  }
  .hz-house-table th:first-child .cell {
    padding-left: 0px;
  }
  .table-box {
    padding-top: 0 !important;
    border: 1px solid #dbdee9;
    padding-bottom: 0 !important;
  }
  .table-header {
    position: relative !important;
    display: inline-block !important;
    height: 100% !important;
  }
  .footer-content {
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
