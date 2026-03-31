<!--
 * @Description: 轻辅-轻辅预付款单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 10:43:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:53:13
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">轻辅预付款单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="showAddBtn" type="success" @click="onAdd">新增</el-button>
      </div>
    </header>
    <template v-if="paymentList && paymentList.length > 0">
      <section v-for="(item, index) in paymentList" :key="item.id" class="container">
        <Bill2 :has-row-padding="false" :has-border="true">
          <template #header>
            <div>
              <div class="btn-wrap">
                <div class="btn-wrap-left">
                  <span class="status">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
                  <DotStatus :has-dot="false" :options="dict.lightBeforePayment" :status="item.checkStatus">
                    {{ item.checkStatusName || '-' }}
                  </DotStatus>
                </div>
                <div class="btn-wrap-right">
                  <el-button v-if="isEnable(2, item)" type="primary" @click="onSubmit(item)">提交</el-button>
                  <el-button v-if="isEnable(16, item)" type="primary" @click="onPass(item)">审核</el-button>
                  <el-button v-if="isEnable(32, item)" type="warning" @click="onReject(item)">驳回</el-button>
                  <el-button v-if="isEnable(4, item)" type="danger" plain @click="setUnable(item)">整单作废</el-button>
                  <el-button v-if="isEnable(64, item)" type="warning" @click="onReserve(item)">反审核</el-button>
                  <el-button v-if="isEnable(1024, item)" type="success" @click="onPay(item)">付首款</el-button>
                </div>
              </div>
              <div class="order-wrap">
                <div class="header-item">单据日期：{{ item.submitTime || '-' }}</div>
                <div class="header-item">单据编号：{{ item.code || '-' }}</div>
                <div class="header-item">合同编号：{{ item.dealCode || '-' }}</div>
                <div class="header-item">工程地址：{{ item.address || '-' }}</div>
              </div>
            </div>
          </template>
          <template #content>
            <div ref="tableRef">
              <el-table
                border
                row-key="id"
                :data="item.decorationOtherMaterials || []"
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
                <el-table-column label="规/型" min-width="100">
                  <template #default="{ row }">{{ row.specification || '-' }}</template>
                </el-table-column>
                <el-table-column label="本次提料量" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.thisOtherNum) }}</template>
                </el-table-column>
                <el-table-column label="单位" min-width="100">
                  <template #default="{ row }">{{ row.unit || '-' }}</template>
                </el-table-column>
                <el-table-column label="单价" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.price) }}</template>
                </el-table-column>
                <el-table-column label="金额" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
                </el-table-column>
                <el-table-column prop="remarks" label="备注" min-width="100">
                  <template #default="{ row }">{{ row.remarks || '-' }}</template>
                </el-table-column>
              </el-table>
              <div class="summary-wrap">
                <span>合计：</span>
                <span>{{ toFixedTwo(item.totalAmount) }}</span>
                <span>预付款</span>
                <span>{{ toFixedTwo(item.prepayAmount) }}</span>
              </div>
            </div>
          </template>
          <template #footer>
            <div>
              <div class="footer-content">
                <div class="footer-item">制单人：{{ item.submitName || '-' }}</div>
                <div class="footer-item">行政经理审核：{{ item.managerCheckName || '-' }}</div>
                <div class="footer-item">财务部审核：{{ item.financeName || '-' }}</div>
              </div>
              <div class="footer-content gray">
                <div class="footer-item">供应商编码：{{ item.supplierCode || '-' }}</div>
                <div class="footer-item">供应商名称：{{ item.supplierName || '-' }}</div>
                <div class="footer-item">付款银行：{{ item.bankInfo || '-' }}</div>
                <div class="footer-item">银行账号：{{ item.cardNum || '-' }}</div>
              </div>
            </div>
          </template>
        </Bill2>
      </section>
    </template>
    <template v-else>
      <div class="empty-content">暂无数据</div>
    </template>

    <!-- 新增-预付款单 -->
    <LightBeforePaymentDialog
      v-if="lightBeforePaymentDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      :deal-id="dealId"
      @determine=";(lightBeforePaymentDialog = false), getList()"
      @cancel="lightBeforePaymentDialog = false"
    />

    <!-- 提交-预付款单 -->
    <LightBeforeSubmitDialog
      v-if="lightBeforeSubmitDialog"
      :payment-id="dialogData.paymentId"
      @determine=";(lightBeforeSubmitDialog = false), getList()"
      @cancel="lightBeforeSubmitDialog = false"
    />

    <!-- 出纳-收首付款 -->
    <LightBeforePayDialog
      v-if="lightBeforePayDialog"
      :payment-id="dialogData.paymentId"
      @determine=";(lightBeforePayDialog = false), getList()"
      @cancel="lightBeforePayDialog = false"
    />
  </div>
</template>

<script lang="ts" setup>
import { ElMessageBox } from 'element-plus'
import { successMessage } from '../../../../utils/message'
import LightBeforePaymentDialog from '@/views/material/components/dialog/LightBeforePaymentDialog.vue'
import LightBeforeSubmitDialog from '@/views/material/components/dialog/LightBeforeSubmitDialog.vue'
import LightBeforePayDialog from '@/views/material/components/dialog/LightBeforePayDialog.vue'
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
  showAddBtn: false, // 是否展示新增按钮
  supplierCode: '', // 供应商code
  budgetId: '', // 预算单id
  paymentList: [], // 列表
  refundList: [],
  tableData: [],
  returnId: '',
  mainStepThreeRefundDialog: '' as any,
  dialogType: '',
  dialogData: {},
  lightBeforePaymentDialog: false, // 新增预付款单
  lightBeforeSubmitDialog: false, // 提交预付款单
  lightBeforePayDialog: false, // 出纳-收首付款
})
const {
  showAddBtn,
  supplierCode,
  budgetId,
  paymentList,
  refundList,
  tableData,
  dialogType,
  dialogData,
  lightBeforePaymentDialog,
  lightBeforeSubmitDialog,
  lightBeforePayDialog,
  returnId,
  mainStepThreeRefundDialog,
} = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = {
    type,
    dealCode,
    dealId,
  }
  const res: any = await api.lightBeforePaymentList(params)
  if (res.code === 200) {
    const resData = res.data || {}
    data.showAddBtn = resData.buttonType
    data.paymentList = resData.dmpList || []
  }
}

function onAdd() {
  data.dialogType = 'add'
  data.lightBeforePaymentDialog = true
}

function onSubmit(row) {
  data.dialogData = { paymentId: row.id }
  data.lightBeforeSubmitDialog = true
}

function onEdit(row) {
  data.supplierCode = row.supplierCode // 供应商编码
  data.budgetId = row.budgetId // 预算单id
  data.returnId = row.id
  data.dialogType = 'edit'
  data.mainStepThreeRefundDialog = true
}

function onPass(row) {
  changeRefundStatus(row.id, 1, '是否确认审核通过')
}

function onReject(row) {
  changeRefundStatus(row.id, 2, '是否确认进行驳回操作')
}

function onReserve(row) {
  changeRefundStatus(row.id, 3, '是否确认进行反审核操作')
}

function setUnable(row) {
  changeRefundStatus(row.id, 7, '是否确认整单作废') // 7:作废
}

function changeRefundStatus(id, checkType, title) {
  ElMessageBox.confirm(`${title}?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const res = await api.lightBeforeChangeStatus({ id, checkType })

      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function onPay(row) {
  data.dialogData = { paymentId: row.id }
  data.lightBeforePayDialog = true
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
  margin-bottom: 30px;
}
header {
  padding: 12px 12px;
}
.empty-content {
  height: 200px;
  display: flex;
  justify-content: center;
  align-items: center;
  border: 1px solid #ccc;
  margin: 0 10px;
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
  .footer_title {
    padding: 0 !important;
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
    margin-top: 10px;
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
  .gray {
    border: 1px solid #dbdee9;
    padding: 30px 10px;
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
