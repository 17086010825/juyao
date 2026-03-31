<!--
 * @Description: 轻辅-轻辅运费付款单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 13:56:12
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:53:24
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">运输费付款单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="showAddBtn" type="success" @click="onAdd">新增</el-button>
      </div>
    </header>
    <template v-if="total > 0">
      <section class="container">
        <Bill2 :has-row-padding="false" has-border>
          <template #header>
            <div>
              <div class="btn-wrap">
                <div class="btn-wrap-left">
                  <span class="status">NO.{{ current.toString().padStart(2, '0') }}</span>
                  <DotStatus :has-dot="false" :options="dict.lightFreight" :status="baseData.auditCondition">
                    {{ baseData.auditConditionName || '待审核' }}
                  </DotStatus>
                </div>
                <div class="btn-wrap-right">
                  <el-button v-if="isEnable(2, baseData)" type="primary" @click="onSubmit(baseData)">提交</el-button>
                  <el-button v-if="isEnable(256, baseData)" type="default" @click="onEdit(baseData)">修改</el-button>
                  <el-button v-if="isEnable(16, baseData)" type="primary" @click="onPass(baseData)">审核</el-button>
                  <el-button v-if="isEnable(32, baseData)" type="warning" @click="onReject(baseData)">驳回</el-button>
                  <el-button v-if="isEnable(4, baseData)" type="danger" plain @click="setUnable(baseData)"
                    >整张作废</el-button
                  >
                  <el-button v-if="isEnable(64, baseData)" type="warning" @click="onReserve(baseData)"
                    >反审核</el-button
                  >
                  <el-button v-if="isEnable(1024, baseData)" type="success" @click="onPay(baseData)">付款</el-button>
                </div>
              </div>
              <div class="order-wrap">
                <div class="header-item">单据日期：{{ baseData.submitTime || '-' }}</div>
                <div class="header-item">单据编号：{{ baseData.code || '-' }}</div>
                <div class="header-item">合同编号：{{ baseData.dealCode || '-' }}</div>
                <div class="header-item">工程地址：{{ baseData.address || '-' }}</div>
              </div>
            </div>
          </template>
          <template #content>
            <TableBox
              :toolbar="false"
              :total="total"
              :size="size"
              :current="current"
              @current-change="(d) => (data.current = d)"
              @size-change="(d) => (data.size = d)"
            >
              <div ref="tableRef">
                <el-table
                  border
                  row-key="id"
                  :data="baseData.detailList || []"
                  :max-height="300"
                  :span-method="objectSpanMethod"
                  class="hz-house-table"
                  :row-class-name="rowStyle"
                >
                  <el-table-column fixed label="分类" min-width="130" align="center">
                    <template #default="{ row }">{{ row.type === 1 ? '运费项' : '上楼费' }}</template>
                  </el-table-column>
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
                  <el-table-column label="本次收料量" min-width="100">
                    <template #default="{ row }">{{ toFixedTwo(row.receivNum) }}</template>
                  </el-table-column>
                  <el-table-column label="层价/电梯" min-width="100">
                    <template #default="{ row }">{{ toFixedTwo(row.upElevator) }}</template>
                  </el-table-column>
                  <el-table-column label="层价/楼梯" min-width="100">
                    <template #default="{ row }">{{ toFixedTwo(row.upStairs) }}</template>
                  </el-table-column>
                  <el-table-column label="费用金额" min-width="100" align="right">
                    <template #default="{ row }">{{ toFixedTwo(row.amout) }}</template>
                  </el-table-column>
                  <el-table-column prop="remark" label="备注" min-width="100">
                    <template #default="{ row }">{{ row.remarks || '-' }}</template>
                  </el-table-column>
                </el-table>
                <div class="summary-wrap">
                  <div class="summary-item">
                    <span>上楼费合计：</span>
                    <span>{{ toFixedTwo(baseData.upAmount) }}</span>
                  </div>
                  <div class="summary-item">
                    <span>运费合计：</span>
                    <span>{{ toFixedTwo(baseData.freightAmount) }}</span>
                  </div>
                  <div class="summary-item">
                    <!-- 合计金额 - 抹零金额 = 应付金额： -->
                    <span>合计金额：</span>
                    <span>{{ toFixedTwo(baseData.totalAmount) }}</span>
                  </div>
                  <div class="summary-item">
                    <span>抹零金额：</span>
                    <span>{{ toFixedTwo(baseData.changeAmount) }}</span>
                  </div>
                  <div class="summary-item">
                    <span>应付金额：</span>
                    <span>{{ toFixedTwo(baseData.handleAmount) }}</span>
                  </div>
                </div>
              </div>
            </TableBox>
          </template>
          <template #footer>
            <div>
              <div class="footer-content">
                <div class="footer-item">制单人：{{ baseData.clerkName || '-' }}</div>
                <div class="footer-item">行政经理审核：{{ baseData.managerCheckName || '-' }}</div>
                <div class="footer-item">财务部审核：{{ baseData.financeName || '-' }}</div>
              </div>
              <div class="footer-content gray">
                <div class="footer-item">供应商编码：{{ baseData.supplierCode || '-' }}</div>
                <div class="footer-item">供应商名称：{{ baseData.supplierName || '-' }}</div>
                <div class="footer-item">付款银行：{{ baseData.supplierBankName || '-' }}</div>
                <div class="footer-item">银行账号：{{ baseData.supplierCard || '-' }}</div>
              </div>
            </div>
          </template>
        </Bill2>
      </section>
    </template>
    <template v-else>
      <div class="empty-content">暂无数据</div>
    </template>

    <!-- 新增运费付款单 step1选择物料-->
    <LightFreightPaymentOneDialog
      v-if="lightFreightPaymentOneDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      :deal-id="dealId"
      @next="onNextAdd"
      @cancel="lightFreightPaymentOneDialog = false"
    />

    <!-- 新增运费付款单-step2合并物料 -->
    <LightFreightPaymentTwoDialog
      v-if="lightFreightPaymentTwoDialog"
      :type="dialogType"
      :freight-id="dialogData.freightId"
      @continueAdd="addStepOne"
      @cancel="lightFreightPaymentTwoDialog = false"
      @submitAdd="onSubmitAdd"
    />

    <!-- 提交，选择相应审核人(行政经理) -->
    <LightFreightSubmitDialog
      v-if="lightFreightSubmitDialog"
      :manager-list="managerCheckList"
      :freight-id="dialogData.freightId"
      @determine=";(lightFreightSubmitDialog = false), getList()"
      @cancel="lightFreightSubmitDialog = false"
    />

    <!-- 出纳付款 -->
    <LightFreightPayDialog
      v-if="lightFreightPayDialog"
      :freight-id="dialogData.freightId"
      :amount="baseData.handleAmount"
      @determine=";(lightFreightPayDialog = false), getList()"
      @cancel="lightFreightPayDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ElMessageBox } from 'element-plus'
import LightFreightPaymentOneDialog from '@/views/material/components/dialog/LightFreightPaymentOneDialog.vue'
import LightFreightPaymentTwoDialog from '@/views/material/components/dialog/LightFreightPaymentTwoDialog.vue'
import LightFreightSubmitDialog from '@/views/material/components/dialog/LightFreightSubmitDialog.vue'
import LightFreightPayDialog from '@/views/material/components/dialog/LightFreightPayDialog.vue'
import dict from '@/views/material/hooks/dict'
import { showBtnHandler } from '@/views/material/hooks'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import { successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()
const data = reactive({
  showAddBtn: false, // 是否展示新增按钮
  size: 1,
  current: 1,
  total: 0,
  pos: '' as any,
  spanArr: [] as any,

  baseData: {}, // 表格数据
  dialogType: '',
  rowStyle({ row }) {
    if (row.flagOverflow === 1) {
      return 'budget-active'
    }
    return ''
  },
  dialogData: {},
  managerCheckList: [], // 行政经理list
  lightFreightPaymentOneDialog: false, // 新增运费付款单 step1
  lightFreightPaymentTwoDialog: false, // 新增运费付款单 step2
  lightFreightSubmitDialog: false, // 提交(选择审批人)
  lightFreightPayDialog: false, // 出纳付款
})
const {
  showAddBtn,
  size,
  current,
  total,
  pos,
  spanArr,
  baseData,
  dialogType,
  dialogData,
  managerCheckList,
  lightFreightPaymentOneDialog,
  lightFreightPaymentTwoDialog,
  lightFreightSubmitDialog,
  lightFreightPayDialog,
  rowStyle,
} = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = {
    size: data.size,
    current: data.current,
    dealCode,
    dealId,
    type,
  }
  const res = await api.lightFreightPaymentList(params)
  if (res.code === 200) {
    const resData = res.data || {}
    const pageData = (resData.dofpListVOPage || {}).records || []
    data.showAddBtn = resData.addButton
    data.managerCheckList = resData.managerCheckList || []
    data.baseData = pageData[0] || {}
    data.total = (resData.dofpListVOPage || {}).total || 0
    setMergeList((pageData[0] || {}).detailList)
  }
}

function onAdd() {
  data.dialogType = 'firstAdd'
  data.lightFreightPaymentOneDialog = true
}

function onSubmitAdd() {
  data.lightFreightPaymentOneDialog = false
  data.lightFreightPaymentTwoDialog = false
  getList()
}

function addStepOne() {
  data.dialogType = 'continueAdd'
  data.lightFreightPaymentTwoDialog = false
  data.lightFreightPaymentOneDialog = true
}

function onNextAdd(record: any = {}) {
  data.dialogType = record.type
  data.lightFreightPaymentOneDialog = false
  data.dialogData = {} // 防止修改作废后后直接新增,dialogData数据未销毁
  data.lightFreightPaymentTwoDialog = true
}

function onSubmit(row) {
  data.dialogData = { freightId: row.id }
  data.lightFreightSubmitDialog = true
}

function onEdit(row) {
  data.dialogType = 'edit'
  data.dialogData = { freightId: row.id }
  data.lightFreightPaymentTwoDialog = true
}

function onPass(row) {
  changeFreightStatus(row.id, 1, '是否确认审核通过')
}

function onReject(row) {
  changeFreightStatus(row.id, 2, '是否确认进行驳回操作')
}

function onReserve(row) {
  changeFreightStatus(row.id, 3, '是否确认进行反审核操作')
}

function setUnable(row) {
  ElMessageBox.confirm(`是否确认整单作废?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const res = await api.lightFreightPaymentDelete({ id: row.id })

      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function changeFreightStatus(id, checkType, title) {
  ElMessageBox.confirm(`${title}?`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const res = await api.lightFreightChangeStatus({ id, checkType })

      if (res.code === 200) {
        successMessage('操作成功!')
        getList()
      }
    })
    .catch(() => ({}))
}

function onPay(row) {
  data.dialogData = { freightId: row.id }
  data.lightFreightPayDialog = true
}

function pageChange(page) {
  data.size = page._pageSize
  data.current = page._currentPage
  getList()
}

function setMergeList(resData = []) {
  data.pos = 0
  data.spanArr = []
  for (let i = 0; i < resData.length; i++) {
    if (i === 0) {
      data.pos = 0
      data.spanArr.push(1)
    } else {
      // 判断当前元素与上一个元素是否相同(分类) 0-上楼费；1-运费
      if (resData[i].type === resData[i - 1].type) {
        data.spanArr[data.pos] += 1
        data.spanArr.push(0)
      } else {
        data.spanArr.push(1)
        data.pos = i
      }
    }
  }
}

function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
  // 合并分类
  if (columnIndex === 0) {
    const _row = data.spanArr[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }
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
    .summary-item {
      padding-right: 40px;
    }
  }

  .images-box {
    padding: 0 10px;
  }
}

:deep() {
  .table-box {
  }
  .table-box .content {
    padding: 0;
  }
  .footer_title {
    padding: 0;
  }
  .vertical-middle {
    text-align: center;
    vertical-align: middle;
    .cell {
      padding-left: 0 !important;
      padding-right: 0 !important;
    }
  }
  .hz-house-table th:first-child .cell {
    padding-left: 0px;
  }
  .table-box {
    padding-top: 0 !important;
    // box-shadow: 0px 0px 10px 0px rgb(173 173 173 / 50%);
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
  .gray {
    height: 60px;
    line-height: 40px;
    border-top: none !important;
    background: #ebeef2;
  }
  .status-text .wait {
    padding: 6px 10px !important;
  }
  .footer-border .border {
    border: none !important;
  }
}
:deep() .budget-active .cell {
  color: #ff3838 !important;
}
</style>
