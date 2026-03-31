<!--
 * @Description: 轻辅收料单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 20:59:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-01-27 21:41:16
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">轻辅收料单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="showReceiptBtn" type="success" @click="onAdd">收料</el-button>
      </div>
    </header>
    <template v-if="lightList.length > 0">
      <section v-for="(item, index) in lightList" :key="item.id" class="container">
        <Bill2 :has-row-padding="false" :has-border="true">
          <template #header>
            <div>
              <div class="btn-wrap">
                <div class="btn-wrap-left">
                  <span class="status">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
                  <DotStatus :has-dot="false" :options="dict.lightReceipt" :status="item.exaState">
                    {{ item.exaName || '' }}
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
              <el-table border row-key="id" :data="item.decReceivingVos || []" :max-height="300" class="hz-house-table">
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
                <el-table-column label="规/型" min-width="100">
                  <template #default="{ row }">{{ row.specification || '-' }}</template>
                </el-table-column>
                <el-table-column label="单位" min-width="100">
                  <template #default="{ row }">{{ row.unit || '-' }}</template>
                </el-table-column>
                <el-table-column label="提料量" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.applyOtherNum) }}</template>
                </el-table-column>
                <el-table-column label="本次收料量" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.thisReceivNum) }}</template>
                </el-table-column>
                <!-- 仅审核后台展示单价和金额 -->
                <template v-if="item.userType === 3">
                  <el-table-column label="单价" min-width="100" align="right">
                    <template #default="{ row }">{{ toFixedTwo(row.price) }}</template>
                  </el-table-column>
                  <el-table-column label="金额" min-width="100" align="right">
                    <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
                  </el-table-column>
                </template>
                <el-table-column prop="remarks" label="备注" min-width="100">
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
              <TitleBar v-if="item.imageUrl" :top-border="false" :bottom-border="false">
                <template #title>收料图片</template>
              </TitleBar>
              <div class="images-box">
                <div class="image-box">
                  <ImageViewer :img-list="item.imageList" />
                  <!--                <FileUploadNew-->
                  <!--                  folder-name="material"-->
                  <!--                  up-load-fun-->
                  <!--                  :del="false"-->
                  <!--                  :add="false"-->
                  <!--                  :form="item"-->
                  <!--                  :photo-name="'imageList'"-->
                  <!--                  :cover="false"-->
                  <!--                  :max-num="15"-->
                  <!--                />-->
                </div>
              </div>
              <div class="footer-content">
                <div class="footer-item">制单人：{{ item.stylistName || '-' }}</div>
                <div class="footer-item">工程部文员审核：{{ item.clerkName || '-' }}</div>
                <div class="footer-item">行政经理审核：{{ item.adminManagerName || '-' }}</div>
              </div>
              <div class="footer-content gray">
                <div class="footer-item">供应商编码：{{ item.supplierCode || '-' }}</div>
                <div class="footer-item">供应商名称：{{ item.supplierName || '-' }}</div>
              </div>
            </div>
          </template>
        </Bill2>
      </section>
    </template>
    <template v-else>
      <div class="empty-content">暂无数据</div>
    </template>

    <!-- 新增收料单-step1 -->
    <LightReceiptStepOneDialog
      v-if="lightReceiptStepOneDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      :deal-id="dealId"
      @next="onNextAdd"
      @cancel="lightReceiptStepOneDialog = false"
    />

    <!-- 新增收料单-step2 -->
    <LightReceiptStepTwoDialog
      v-if="lightReceiptStepTwoDialog"
      :type="dialogType"
      :other-code="dialogData.otherCode"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      @continueAdd="addStepOne"
      @cancel="lightReceiptStepTwoDialog = false"
      @submitAdd="onSubmitAdd"
    />

    <!-- 审核收料单，选择相应审核人(行政经理) -->
    <LightReceiptSubmitDialog
      v-if="lightReceiptSubmitDialog"
      :manager-list="dialogData.managerList"
      :other-code="dialogData.otherCode"
      :deal-type="type"
      :deal-code="dealCode"
      @determine=";(lightReceiptSubmitDialog = false), getList()"
      @cancel="lightReceiptSubmitDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { reactive } from 'vue'
import { ElMessageBox } from 'element-plus'
import LightReceiptStepOneDialog from '@/views/material/components/dialog/LightReceiptStepOneDialog.vue'
import LightReceiptStepTwoDialog from '@/views/material/components/dialog/LightReceiptStepTwoDialog.vue'
import LightReceiptSubmitDialog from '@/views/material/components/dialog/LightReceiptSubmitDialog.vue'
import { successMessage } from '../../../../utils/message'
import dict from '@/views/material/hooks/dict'
import { showBtnHandler } from '@/views/material/hooks'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const data = reactive({
  showReceiptBtn: false,
  supplierCode: '', // 供应商code
  budgetId: '', // 预算单id
  lightList: [],
  tableData: [],
  dialogType: '',
  dialogData: {},
  lightReceiptStepOneDialog: false, // 新增收料 step1
  lightReceiptStepTwoDialog: false, // 新增收料 step2
  lightReceiptSubmitDialog: false, // 提交操作选择审核人
})
const {
  showReceiptBtn,
  supplierCode,
  budgetId,
  lightList,
  tableData,
  dialogType,
  dialogData,
  lightReceiptStepOneDialog,
  lightReceiptStepTwoDialog,
  lightReceiptSubmitDialog,
} = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = { type, dealCode }
  const res = await api.lightReceiptList(params)
  if (res.code === 200) {
    const queryData = res.data || {}
    data.showReceiptBtn = queryData.buttonSL
    data.lightList = (queryData.decorationORList || []).map((v) => {
      const imageList = (v.imageUrl || []).map((image) => ({
        fullUrl: image,
      }))
      return { ...v, imageList }
    })
  }
}

function onAdd() {
  data.dialogType = 'firstAdd'
  data.lightReceiptStepOneDialog = true
}

function onSubmitAdd() {
  data.lightReceiptStepOneDialog = false
  data.lightReceiptStepTwoDialog = false
  getList()
}

function addStepOne(data: any = {}) {
  data.dialogType = 'continueAdd' as any
  data.lightReceiptStepTwoDialog = false as any
  data.lightReceiptStepOneDialog = true as any
}

function onNextAdd(record: any = {}) {
  data.dialogType = record.type
  data.lightReceiptStepOneDialog = false
  data.lightReceiptStepTwoDialog = true
}

function onSubmit(row) {
  // this.lightReceiptCheckClerkDialog = true
  changeSupplierReceiptStatus(row.otherCode, 1, '是否确认提交')
}

function setUnable(row) {
  changeSupplierReceiptStatus(row.otherCode, 3, '是否确认整单作废')
}

function changeSupplierReceiptStatus(otherCode, buttonType, title) {
  ElMessageBox.confirm(`${title}?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const params = {
        buttontype: buttonType,
        otherCode,
        dealCode,
        type,
      }
      const res: any = await api.lightReceiptSupplierOperate(params)
      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function onEdit(row) {
  data.dialogData = { otherCode: row.otherCode } // 单据编号
  data.dialogType = 'edit'
  data.lightReceiptStepTwoDialog = true
}

function onPass(row) {
  // jobType === 1(监理审核通过)，需要选择 行政经理
  if (row.jobType === 1) {
    data.dialogData = {
      otherCode: row.otherCode,
      managerList: row.decOtherJobVos || [],
    }
    data.lightReceiptSubmitDialog = true
  } else {
    changeReceiptStatus(row.otherCode, 1, '是否确认审核通过')
  }
}

function onReject(row) {
  changeReceiptStatus(row.otherCode, 2, '是否确认进行驳回操作')
}

function onReserve(row) {
  changeReceiptStatus(row.otherCode, 3, '是否确认进行反审核操作')
}

function changeReceiptStatus(otherCode, examineStatus, title) {
  ElMessageBox.confirm(`${title}?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const params = {
        type,
        dealCode,
        otherCode,
        examineStatus,
      }
      const res = await api.lightReceiptChangeSystemStatus(params)

      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function isEnable(number, row) {
  return showBtnHandler(number, row.buttonFlag)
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
    padding: 16px 0;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 10px;
    .footer-item {
      flex: 1;
    }
  }
  .gray {
    border: 1px solid #dbdee9;
    border-top: none !important;
    padding: 20px 10px;
    background-color: #dbdee9;
  }
  .status-text .wait {
    padding: 6px 10px !important;
  }
  .footer-border .border {
    border: none !important;
  }
}
</style>
