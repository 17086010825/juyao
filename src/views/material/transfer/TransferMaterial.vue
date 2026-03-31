<!--
 * @Description: 调拨单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-02-08 19:04:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-10 17:24:21
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">调拨单({{ dealCode }})</span>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="addMainButtonFlag" type="success" @click="onAdd('main')">主材调拨</el-button>
        <el-button v-if="addOtherButtonFlag" type="success" @click="onAdd('light')">轻辅调拨</el-button>
      </div>
    </header>
    <template v-if="transferList.length > 0">
      <section v-for="(item, index) in transferList" :key="item.id" class="container">
        <Bill2 :has-row-padding="false">
          <template #header>
            <div class="btn-wrap">
              <div class="btn-wrap-left">
                <span class="status">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
                <DotStatus :has-dot="false" :options="dict.transferMaterial" :status="item.allocationStatus">
                  {{ item.statusName || '待审核' }}
                </DotStatus>
              </div>
              <div class="btn-wrap-right">
                <el-button v-if="isEnable(32768, item)" type="primary" @click="onSubmit(item)">确认</el-button>
                <el-button v-if="isEnable(65536, item)" type="warning" @click="onReserve(item)">反确认</el-button>
                <el-button v-if="isEnable(256, item)" type="default" @click="onEdit(item)">修改</el-button>
                <el-button v-if="isEnable(32, item)" type="warning" @click="onReject(item)">驳回</el-button>
                <el-button v-if="isEnable(4, item)" type="danger" plain @click="setUnable(item)">整张作废</el-button>
              </div>
            </div>
            <div class="order-wrap">
              <div class="header-item">单据日期：{{ item.submitTime || '-' }}</div>
              <div class="header-item">单据编号：{{ item.code || '-' }}</div>
            </div>
          </template>
          <template #content>
            <div ref="tableRef">
              <el-table border row-key="id" :data="item.detailVOList || []" :max-height="300" class="hz-house-table">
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
                <el-table-column label="品牌" min-width="100">
                  <template #default="{ row }">{{ row.brand || '-' }}</template>
                </el-table-column>
                <el-table-column label="供应商" min-width="100">
                  <template #default="{ row }">{{ row.supplierName || '-' }}</template>
                </el-table-column>
                <el-table-column label="规/型" min-width="100">
                  <template #default="{ row }">{{ row.goodsModel || '-' }}</template>
                </el-table-column>
                <el-table-column label="单位" min-width="100">
                  <template #default="{ row }">{{ row.goodsUnit || '-' }}</template>
                </el-table-column>
                <el-table-column label="调拨数量" min-width="100">
                  <template #default="{ row }">{{ toFixedTwo(row.allocationNum) }}</template>
                </el-table-column>
                <el-table-column label="单价" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.recPrice) }}</template>
                </el-table-column>
                <el-table-column label="金额" min-width="100" align="right">
                  <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
                </el-table-column>
                <el-table-column prop="remark" label="备注" min-width="100">
                  <template #default="{ row }">{{ row.remark || '-' }}</template>
                </el-table-column>
              </el-table>
              <div class="summary-wrap">
                <span>合计：</span>
                <span>{{ toFixedTwo(item.allocationAmount) }}</span>
              </div>
            </div>
          </template>
          <template #footer>
            <div class="footer-content first-content">
              <div class="footer-item">制单人：{{ item.submitName || '-' }}</div>
              <div class="footer-item">调入方确认：{{ item.determineName || '-' }}</div>
            </div>
            <div class="footer-content gray-border">
              <div class="hz-mr16">调出方：</div>
              <div class="hz-mr100">工程监理：{{ item.submitName || '-' }}</div>
              <el-tooltip class="item" effect="dark" :content="item.outAddress" placement="top-end">
                <div>调入方地址：{{ item.outAddress || '-' }}</div>
              </el-tooltip>
            </div>
            <div class="footer-content gray">
              <div class="hz-mr16">调入方：</div>
              <div class="hz-mr100">工程监理：{{ item.determineName || '-' }}</div>
              <el-tooltip class="item" effect="dark" :content="item.inAddress" placement="top-end">
                <div>调入方地址：{{ item.inAddress || '-' }}</div>
              </el-tooltip>
            </div>
          </template>
        </Bill2>
      </section>
    </template>
    <template v-else>
      <div class="empty-content">暂无数据</div>
    </template>

    <!-- 新增&&修改调拨单-step1选择物料 -->
    <TransferStepOneDialog
      v-if="transferStepOneDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      @next="onNextAdd"
      @selectTransfer="handleSelectTransfer"
      @cancel="transferStepOneDialog = false"
    />

    <!-- 新增&&修改调拨单-step2合并物料 -->
    <TransferStepTwoDialog
      v-if="transferStepTwoDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      :callout-data="dialogData.calloutData"
      @continueAdd="addStepTwo"
      @cancel="transferStepTwoDialog = false"
      @submitAdd="onSubmitAdd"
    />
    <!-- :allocation-id="dialogData.allocationId" -->

    <!-- 选择调入方 -->
    <SelectTransferDialog
      v-if="selectTransferDialog"
      :list="dialogData.list"
      :type="dialogType"
      :deal-type="type"
      :deal-code="dealCode"
      @cancel="selectTransferDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import { ElMessageBox } from 'element-plus'
import SelectTransferDialog from '@/views/material/components/dialog/SelectTransferDialog.vue'
import TransferStepOneDialog from '@/views/material/components/dialog/TransferStepOneDialog.vue'
import TransferStepTwoDialog from '@/views/material/components/dialog/TransferStepTwoDialog.vue'
import { showBtnHandler } from '@/views/material/hooks'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
const {
  globalData: { dealId, dealCode, type },
  state: { transferMaterialInfo },
  SetTransferMaterialId,
} = useMaterialStore()

const data = reactive<any>({
  addMainButtonFlag: false,
  addOtherButtonFlag: false,
  transferList: [],
  tableData: [],
  dialogType: '',
  dialogData: {},
  selectTransferDialog: false, // 选择调入方
  transferStepOneDialog: false, // 新增调拨单 step1
  transferStepTwoDialog: false, // 新增调拨单 step2
})

const {
  addMainButtonFlag,
  addOtherButtonFlag,
  transferList,
  tableData,
  dialogType,
  dialogData,
  selectTransferDialog,
  transferStepOneDialog,
  transferStepTwoDialog,
} = toRefs(data)

function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const params = { dealType: type, dealCode }
  const res = await api.transferMaterialList(params)
  if (res.code === 200) {
    const resData = res.data || {}
    data.addMainButtonFlag = resData.addMainButtonFlag
    data.addOtherButtonFlag = resData.addOtherButtonFlag
    data.transferList = resData.allocationListVOList || []
  }
}

function onAdd(type) {
  data.dialogType = type
  data.transferStepOneDialog = true
}

function handleSelectTransfer(list) {
  data.dialogData = { list }
  data.selectTransferDialog = true
}

function onSubmitAdd() {
  data.transferStepOneDialog = false
  data.transferStepTwoDialog = false
  getList()
}

function addStepTwo() {
  data.dialogType = 'continueAdd'
  data.transferStepTwoDialog = false
  data.transferStepOneDialog = true
}

function onNextAdd(record: any = {}) {
  data.dialogType = record.type
  data.dialogData = { calloutData: record.baseData } // 调出数据
  data.transferStepOneDialog = false
  data.transferStepTwoDialog = true
}

function onSubmit(row) {
  if (row.allocationStatus === 1) {
    changeTransferStatus(row.id, 2, '是否确认提交') // 2 调入方确认
  } else {
    // 调出方确认
    changeTransferStatus(row.id, 1, '是否确认提交') // 1 调出确认
  }
}

function onEdit(row) {
  data.dialogType = 'edit'
  SetTransferMaterialId(row.id)
  data.transferStepTwoDialog = true
}

function onReject(row) {
  changeTransferStatus(row.id, 4, '是否确认进行驳回操作')
}

function onReserve(row) {
  changeTransferStatus(row.id, 3, '是否进行反确认操作')
}

function setUnable(row) {
  changeTransferStatus(row.id, 9, '是否确认整单作废')
}

function changeTransferStatus(alloCcationId, status, title) {
  ElMessageBox.confirm(`${title}?`, '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const params = { alloCcationId, status }

      const res = await api.transferChangeStatus(params)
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
  justify-content: flex-start;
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
  .footer {
    //display: flex;
  }
  .footer-content {
    border-top: 1px solid #515459 !important;
    height: 40px;
    line-height: 40px;
    display: grid;
    grid-template-columns: 1fr 1fr 1fr;
    align-items: center;
    padding-left: 10px;
    .footer-item {
      flex: 1;
    }
  }
  .gray-border {
    background: #ebeef2;
    border-bottom: 1px dashed #979797 !important;
    border-top: none !important;
  }
  .first-content {
    height: 60px;
  }
  .gray {
    background: #ebeef2;
    border-top: none !important;
  }
  .border .footer-item {
    border-bottom: 1px dashed #979797 !important;
  }
  .status-text .wait {
    padding: 6px 10px !important;
  }
  .footer-border .border {
    border: none !important;
  }
}
.item {
  max-width: 400px;
  white-space: nowrap;
  text-overflow: ellipsis;
  overflow: hidden;
}
</style>
