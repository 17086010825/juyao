<!--
 * @Description: 轻辅人工预算单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: wudongyu
 * @LastEditTime: 2022-02-14 16:09:38
-->
<template>
  <div v-loading="loading">
    <header>
      <TitleBar :top-border="false" :bottom-border="false">
        <template #title>
          <div class="bar-title-left">
            <span class="hz-mr16">轻辅人工预算单({{ dealCode }})</span>
            <DotStatus :has-dot="false" :options="dict.auditCondition" :status="baseData.auditCondition">
              {{ baseData.typename }}
            </DotStatus>
          </div>
        </template>
        <template #right>
          <div>
            <!-- <el-button v-if="isEnable(4)" type="primary" @click="onUnableBudget">作废预算单据</el-button> -->
            <el-button type="primary" @click="jumpLightHistory">历史收料详情</el-button>
          </div>
        </template>
      </TitleBar>
      <div class="operate-bar">
        <el-button v-if="isEnable(128)" type="success" @click="onAdd">新增</el-button>
        <el-button v-if="isEnable(2)" type="primary" @click="onSubmit">提交</el-button>
        <el-button v-if="isEnable(256)" type="default" @click="onEdit">修改</el-button>
        <el-button v-if="isEnable(16)" type="primary" @click="onFinalPass">通过</el-button>
        <el-button v-if="isEnable(32)" type="warning" @click="onFinalReject">驳回</el-button>
        <el-button v-if="isEnable(64)" type="warning" @click="onFinalReserve">反审核</el-button>
      </div>
    </header>
    <section class="container">
      <Bill2>
        <template #header>
          <div class="header-item">单据日期：{{ baseData.submitTime || '-' }}</div>
          <div class="header-item">单据编号：{{ baseData.code || '-' }}</div>
          <div class="header-item">合同编号：{{ baseData.dealCode || '-' }}</div>
          <div class="header-item">工程地址：{{ baseData.address || '-' }}</div>
        </template>
        <template #content>
          <TableBox :toolbar="false" :has-footer="false">
            <template #default="{ maxHeight: h }">
              <div ref="tableRef">
                <el-table border row-key="id" :data="tableData" :max-height="h - 200" :span-method="objectSpanMethod">
                  <el-table-column
                    fixed
                    type="index"
                    :index="indexFormat"
                    width="50"
                    class-name="vertical-middle"
                    label="序号"
                    align="center"
                  />
                  <el-table-column fixed prop="workName" label="工种" min-width="100" class-name="vertical-middle" />
                  <el-table-column
                    fixed
                    prop="detailType"
                    label="二级分类"
                    min-width="100"
                    class-name="no-summary vertical-middle"
                  >
                    <template #default="scope">
                      {{ dict.detailType[scope.row.detailType] || '-' }}
                    </template>
                  </el-table-column>
                  <el-table-column fixed label="编码" :min-width="130" class-name="no-summary">
                    <template #default="{ row }">{{ row.materialsCode || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="名称" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.materialsName || '-' }}</template>
                  </el-table-column>
                  <el-table-column prop="supplierName" label="供应商" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.supplierName || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="品牌" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.brand || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="规/型" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.specification || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="单位" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.unit || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="应提量" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ toFixedTwo(row.oughtAmount) }}</template>
                  </el-table-column>
                  <el-table-column label="预算量" min-width="100" align="right" class-name="no-summary">
                    <template #default="{ row }">{{ toFixedTwo(row.amount) }}</template>
                  </el-table-column>
                  <el-table-column label="单价" min-width="100" align="right" class-name="no-summary">
                    <template #default="{ row }">{{ toFixedTwo(row.price) }}</template>
                  </el-table-column>
                  <el-table-column label="预算金额" min-width="100" align="right" class-name="no-summary">
                    <template #default="{ row }">{{ toFixedTwo(row.subtotal) }}</template>
                  </el-table-column>
                  <el-table-column prop="remark" label="备注" min-width="100" class-name="no-summary">
                    <template #default="{ row }">{{ row.remark || '-' }}</template>
                  </el-table-column>
                  <el-table-column
                    prop="upElevator"
                    label="每层价位(电梯)"
                    min-width="120"
                    align="right"
                    class-name="no-summary"
                  >
                    <template #default="{ row }">{{ toFixedTwo(row.upElevator) }}</template>
                  </el-table-column>
                  <el-table-column
                    prop="upStairs"
                    label="每层价位(楼梯)"
                    min-width="120"
                    align="right"
                    class-name="no-summary"
                  >
                    <template #default="{ row }">{{ toFixedTwo(row.upStairs) }}</template>
                  </el-table-column>
                  <el-table-column
                    prop="upAmount"
                    label="上楼数量"
                    min-width="100"
                    align="right"
                    class-name="no-summary"
                  >
                    <template #default="{ row }">{{ row.upAmount || '-' }}</template>
                  </el-table-column>
                  <el-table-column label="上楼费" min-width="100" align="right" class-name="no-summary">
                    <template #default="{ row }">{{ toFixedTwo(row.upSubtotal) }}</template>
                  </el-table-column>
                  <el-table-column prop="clerkId" label="审核人" min-width="160" class-name="vertical-middle">
                    <template #default="{ row }">
                      <template v-if="!row.buttonType">
                        {{ row.clerkName || '-' }}
                      </template>
                      <template v-else>
                        <div class="btn-text-box">
                          <el-link v-if="isInnerEnable(16, row.buttonType)" type="primary" @click="onClerkPass(row)"
                            >通过</el-link
                          >
                          <el-link v-if="isInnerEnable(32, row.buttonType)" type="primary" @click="onClerkReject(row)"
                            >驳回</el-link
                          >
                          <el-link v-if="isInnerEnable(64, row.buttonType)" type="primary" @click="onClerkReserve(row)"
                            >反审核</el-link
                          >
                        </div>
                      </template>
                    </template>
                  </el-table-column>
                </el-table>
              </div>
            </template>
          </TableBox>
        </template>
        <template #footer>
          <div class="footer-item">制单人：{{ baseData.budgeterName || '-' }}</div>
          <div class="footer-item">工程经理审核：{{ baseData.projectManagerName || '-' }}</div>
          <div class="footer-item">行政经理审核：{{ baseData.adminManagerName || '-' }}</div>
        </template>
      </Bill2>
    </section>

    <!-- 新增轻辅人工预算单 -->
    <FirstLightBudgetDialog
      v-if="firstLightBudgetDialog"
      :type="dialogType"
      @submitAdd="onSubmitAdd"
      @next="onNextAdd"
      @cancel="firstLightBudgetDialog = false"
    />

    <!-- 添加工种相关费用 -->
    <SecondLightBudgetDialogVue
      v-if="secondLightBudgetDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      @continueAdd="addStepOne"
      @cancel="secondLightBudgetDialog = false"
      @submitAdd="onSubmitAdd"
    />

    <!-- 提交预算，选择相应审核人 -->
    <SubmitLightBudgetDialogVue
      v-if="submitLightBudgetDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      :data="dialogData"
      @determine=";(submitLightBudgetDialog = false), getList()"
      @cancel="submitLightBudgetDialog = false"
    />

    <!-- 驳回原因,公用 -->
    <RejectDialogVue
      v-if="rejectDialog"
      :type="dialogType"
      :data="dialogData"
      @determine="handleRejectSubmit"
      @cancel="rejectDialog = false"
    />

    <!-- 整单驳回-工程经理 -->
    <ProjectManagerRejectDialogVue
      v-if="projectManagerRejectDialog"
      :type="dialogType"
      :deal-type="type"
      :deal-id="dealId"
      :deal-code="dealCode"
      :data="dialogData"
      @determine=";(projectManagerRejectDialog = false), getList()"
      @cancel="projectManagerRejectDialog = false"
    />
  </div>
</template>

<script setup lang="ts">
import FirstLightBudgetDialog from '@/views/material/components/dialog/FirstLightBudgetDialog.vue'
import SecondLightBudgetDialogVue from '@/views/material/components/dialog/SecondLightBudgetDialog.vue'
import SubmitLightBudgetDialogVue from '@/views/material/components/dialog/SubmitLightBudgetDialog.vue'
import RejectDialogVue from '@/views/material/components/dialog/RejectDialog.vue'
import ProjectManagerRejectDialogVue from '@/views/material/components/dialog/ProjectManagerRejectDialog.vue'
import useHook from '.'
import dict from '@/views/material/hooks/dict'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import useJump from '@/hook/useJump'
const { jumpLightHistory } = useJump()
const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()
const {
  data,
  getList,
  onAdd,
  onEdit,
  onSubmit,
  onFinalPass,
  onFinalReject,
  onFinalReserve,
  onClerkPass,
  onClerkReject,
  onClerkReserve,
  handleProjectManagerSubmit,
  handleAdminManagerSubmit,
  handleRejectSubmit,
  handleInlineRejectSubmit,
  addStepOne,
  onNextAdd,
  onSubmitAdd,
  showReceiveHistoryDetail,
  isEnable,
  isInnerEnable,
  setMergeList,
  objectSpanMethod,
  indexFormat,
} = useHook({ dealId, dealCode, type })
const {
  pos,
  pos2,
  pos3,
  tableData,
  baseData,
  spanArr,
  spanArr2,
  spanArr3,
  dialogType,
  dialogData,
  firstLightBudgetDialog,
  secondLightBudgetDialog,
  unableHistoryDialog,
  receiveHistoryDialog,
  lightRejectDialog,
  submitLightBudgetDialog,
  rejectDialog,
  projectManagerRejectDialog,
} = toRefs(data)
</script>

<style lang="scss" scoped>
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
  justify-content: flex-start;
  align-items: center;
  margin-bottom: 10px;
}

:deep() {
  .vertical-middle {
    text-align: center;
    vertical-align: middle;
  }
  .hz-house-table th:first-child .cell {
    padding-left: 0px;
  }
  .table-header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    padding-left: 10px;
    .header-item {
      flex: 1;
    }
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
  // 合计样式
  .el-table__fixed-footer-wrapper tbody td {
    background-color: rgba(51, 112, 255, 0.08);
    border-top: 1px solid #baccf5;
    .cell {
      font-weight: 600;
      color: #3370ff;
      display: none;
    }
  }
  .el-table__footer-wrapper td {
    background-color: rgba(51, 112, 255, 0.08);
    border-top: 1px solid #baccf5;
    .cell {
      font-weight: 600;
      color: #3370ff;
    }
  }
  // 合计行不展示信息
  .el-table__body-wrapper .el-table__row {
    &:last-child {
      .no-summary .cell {
        display: none;
      }
    }
  }
  .el-table__fixed-body-wrapper .el-table__row {
    &:last-child {
      .no-summary .cell {
        display: none;
      }
    }
  }
}
:deep() {
  .table-box .content {
    padding: 0;
  }
  .el-tabs__content {
    padding: 0 !important;
  }
}
</style>
