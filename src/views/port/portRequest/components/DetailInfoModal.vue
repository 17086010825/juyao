<!--
 * @Author: bowen
 * @Date: 2022-09-16 13:05:57
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-16 16:39:51
 * @Description: 详情模态框
-->
<script setup lang="ts">
defineProps({
  visible: { type: Boolean, required: true, default: false },
  isCheckPage: {
    type: Boolean,
    default() {
      return false
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['handleClose'])
</script>

<template>
  <el-dialog :model-value="visible" title="申请信息详情" width="700px" @close="emits('handleClose')">
    <div class="port-item">
      <div class="port-label">申请人员:</div>
      <div class="port-value">{{ data.userDept }}-{{ data.userName }}</div>
    </div>
    <div class="port-item">
      <div class="port-label">端口名称:</div>
      <div class="port-value">{{ data.portName || '-' }}</div>
    </div>
    <div class="port-item-box">
      <div class="port-item">
        <div class="port-label">端口单价:</div>
        <div class="port-value">{{ data.portAmount }}</div>
      </div>
      <div class="port-item">
        <div class="port-label">供应商家:</div>
        <div class="port-value">{{ data.portSupplierName || '-' }}</div>
      </div>
    </div>
    <div class="port-item-box">
      <div class="port-item">
        <div class="port-label">端口类型:</div>
        <div class="port-value">{{ data.portTypeName || '-' }}</div>
      </div>
      <div class="port-item">
        <div class="port-label">端口编号:</div>
        <div class="port-value">{{ data.portCode }}</div>
      </div>
    </div>
    <div class="port-item-box">
      <div class="port-item">
        <div class="port-label">绑定电话:</div>
        <div class="port-value">{{ data.portPhone }}</div>
      </div>
      <div class="port-item">
        <div class="port-label">绑定账号:</div>
        <div class="port-value">{{ data.portBind }}</div>
      </div>
    </div>
    <div class="port-item-box">
      <div class="port-item">
        <div class="port-label">审核状态:</div>
        <div class="port-value">
          <DotStatus
            :options="{
              1: 'wait',
              2: 'wait',
              3: 'complete',
              4: 'fail',
              5: 'fail',
            }"
            :status="data.checkStatus"
            :show-bg="false"
          >
            {{ data.checkStatusName }}
          </DotStatus>
        </div>
      </div>
      <div class="port-item">
        <div class="port-label">交款状态:</div>
        <div class="port-value">
          <DotStatus :options="{ 0: 'fail', 1: 'complete' }" :status="data.applyVerifyCheck" :show-bg="false">
            {{ data.applyVerifyCheck === 0 ? '未交款' : '已交款' }}
          </DotStatus>
        </div>
      </div>
    </div>
    <div v-if="data.checkStatus === 5" class="port-item">
      <div class="port-label">驳回原因:</div>
      <div class="port-value">{{ data.examineReasons || '-' }}</div>
    </div>
    <div class="port-item">
      <div class="port-label">扣款类型:</div>
      <div class="port-value">{{ data.deductionTypeName }}</div>
    </div>
    <div v-if="data.deductionType === 2" class="port-item-box">
      <div class="port-item">
        <div class="port-label">扣款人员:</div>
        <div class="port-value">{{ data.deductionUserName }}</div>
      </div>
      <div class="port-item">
        <div class="port-label">联系方式:</div>
        <div class="port-value">{{ data.deductionUserPhone || '-' }}</div>
      </div>
    </div>
    <div class="port-item">
      <div class="port-label">备注信息:</div>
      <div class="port-value">{{ data.remarks || '-' }}</div>
    </div>
    <!-- 扣款类型不是现金 && 审核页面 -->
    <!-- <template v-if="data.deductionType !== 0 && isCheckPage">
      <el-tabs type="border-card">
        <el-tab-pane label="合同信息">
          <el-table
            v-if="data.portBingVO.wageDeals.length"
            show-summary
            :header-cell-style="manageTableStyle"
            class="hz-manage-table"
            border
            :data="data.portBingVO.wageDeals"
            :max-height="300"
            :row-class-name="tableRowClassName"
            :summary-method="getTabSummaries"
          >
            <el-table-column
              label="姓名"
              prop="staffName"
              min-width="74"
              show-overflow-tooltip
            />
            <el-table-column
              label="员工部门"
              prop="staffDept"
              min-width="134"
              show-overflow-tooltip
            />
            <el-table-column
              label="批次号"
              min-width="90"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.batchNum || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="合同编号"
              min-width="170"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.dealCode || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="关联合同"
              min-width="170"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{
                row.relationDealCode || '-'
              }}</template>
            </el-table-column>
            <el-table-column
              label="实发工资(元)"
              min-width="114"
              show-overflow-tooltip
              prop="wage"
              align="right"
            >
              <template #default="{ row }">{{
                row.wage | toFixedTwo
              }}</template>
            </el-table-column>
          </el-table>
          <NoData v-else />
        </el-tab-pane>
        <el-tab-pane label="折单信息">
          <el-table
            v-if="data.portBingVO.fractureDetail.length"
            show-summary
            :header-cell-style="manageTableStyle"
            class="hz-manage-table"
            border
            :data="data.portBingVO.fractureDetail"
            :max-height="300"
            :summary-method="getTabSummaries"
          >
            <el-table-column
              label="合同编号"
              prop="dealCode"
              min-width="150"
              show-overflow-tooltip
            />
            <el-table-column
              label="合同类型"
              prop="type"
              min-width="130"
              show-overflow-tooltip
            />
            <el-table-column
              label="折单编号"
              prop="fractureCode"
              min-width="150"
              show-overflow-tooltip
            />
            <el-table-column
              label="折单金额(元)"
              min-width="130"
              show-overflow-tooltip
              align="right"
              prop="fractureAmount"
            >
              <template #default="{ row }">{{
                row.fractureAmount || '-'
              }}</template>
            </el-table-column>
          </el-table>
          <NoData v-else />
        </el-tab-pane>
        <el-tab-pane label="罚款信息">
          <el-table
            v-if="data.portBingVO.fineDetails.length"
            :header-cell-style="manageTableStyle"
            show-summary
            class="hz-manage-table"
            border
            :data="data.portBingVO.fineDetails"
            :max-height="300"
            :summary-method="getTabSummaries"
          >
            <el-table-column
              label="编号"
              prop="fineNo"
              min-width="140"
              show-overflow-tooltip
              fixed
            />
            <el-table-column
              label="罚款人"
              prop="fineUserName"
              min-width="80"
              show-overflow-tooltip
              fixed
            />
            <el-table-column
              label="部门"
              prop="fineUserDept"
              min-width="150"
              show-overflow-tooltip
            />
            <el-table-column
              label="罚款项目"
              prop="fineItemName"
              min-width="100"
              show-overflow-tooltip
            />
            <el-table-column
              label="金额(元)"
              min-width="100"
              show-overflow-tooltip
              align="right"
              prop="fineAmount"
            >
              <template #default="{ row }">{{
                row.fineAmount | toFixedTwo
              }}</template>
            </el-table-column>
            <el-table-column
              label="日期"
              prop="fineDate"
              min-width="160"
              show-overflow-tooltip
            />
            <el-table-column label="备注" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">{{ row.remarks || '-' }}</template>
            </el-table-column>
          </el-table>
          <NoData v-else />
        </el-tab-pane>
        <el-tab-pane label="借款信息">
          <el-table
            v-if="data.portBingVO.loanDetails.length"
            :header-cell-style="manageTableStyle"
            show-summary
            class="hz-manage-table"
            border
            :data="data.portBingVO.loanDetails"
            :max-height="300"
            :summary-method="getTabSummaries"
          >
            <el-table-column
              label="编号"
              prop="loanNo"
              min-width="140"
              show-overflow-tooltip
              fixed
            />
            <el-table-column
              label="姓名"
              prop="loanUserName"
              min-width="90"
              show-overflow-tooltip
              fixed
            />
            <el-table-column
              label="部门"
              prop="loanDept"
              min-width="150"
              show-overflow-tooltip
            />
            <el-table-column
              label="金额(元)"
              min-width="120"
              align="right"
              prop="loanAmount"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{
                row.loanAmount | toFixedTwo
              }}</template>
            </el-table-column>
            <el-table-column
              label="借款日期"
              min-width="160"
              show-overflow-tooltip
              prop="loanDate"
            />
            <el-table-column
              label="借款原因"
              min-width="150"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{
                row.loanReason || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="备注" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">{{ row.remarks || '-' }}</template>
            </el-table-column>
          </el-table>
          <NoData v-else />
        </el-tab-pane>
        <el-tab-pane label="端口信息">
          <el-table
            v-if="data.portBingVO.portDetails.length"
            show-summary
            :header-cell-style="manageTableStyle"
            class="hz-manage-table"
            border
            :data="data.portBingVO.portDetails"
            :max-height="300"
            :summary-method="getTabSummaries"
          >
            <el-table-column
              label="申请编号"
              min-width="150"
              show-overflow-tooltip
              fixed
            >
              <template #default="{ row }">{{ row.applyCode || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="姓名"
              min-width="80"
              show-overflow-tooltip
              fixed
            >
              <template #default="{ row }">{{ row.userName || '-' }}</template>
            </el-table-column>
            <el-table-column label="部门" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">{{ row.userDept || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="端口名称"
              min-width="180"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.portName || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="端口代码"
              min-width="100"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.portCode || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="申请日期"
              min-width="170"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{
                row.applyVerifyDate || '-'
              }}</template>
            </el-table-column>
            <el-table-column
              label="单价(元)"
              min-width="120"
              align="right"
              show-overflow-tooltip
              prop="portAmount"
            >
              <template #default="{ row }">{{
                row.portAmount | toFixedTwo
              }}</template>
            </el-table-column>
            <el-table-column
              label="绑定账号"
              min-width="120"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.portBind || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="电话号码"
              min-width="120"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{ row.portPhone || '-' }}</template>
            </el-table-column>
            <el-table-column
              label="供应商"
              min-width="120"
              show-overflow-tooltip
            >
              <template #default="{ row }">{{
                row.portSupplierName || '-'
              }}</template>
            </el-table-column>
            <el-table-column label="备注" min-width="150" show-overflow-tooltip>
              <template #default="{ row }">{{ row.remarks || '-' }}</template>
            </el-table-column>
          </el-table>
          <NoData v-else />
        </el-tab-pane>
        <el-tab-pane label="负工资信息">
          <template v-if="wageStaff.staffName">
            <div class="port-item">
              <div class="port-label" style="width: 80px">员工姓名:</div>
              <div class="port-value">{{ wageStaff.staffName || '-' }}</div>
            </div>
            <div class="port-item">
              <div class="port-label" style="width: 80px">员工部门:</div>
              <div class="port-value">{{ wageStaff.staffDept || '-' }}</div>
            </div>
            <div class="port-item">
              <div class="port-label" style="width: 80px">人员编码:</div>
              <div class="port-value">{{ wageStaff.staffCode || '-' }}</div>
            </div>
            <div class="port-item">
              <div class="port-label" style="width: 80px">批次号:</div>
              <div class="port-value">{{ wageStaff.batchNum || '-' }}</div>
            </div>
            <div class="port-item">
              <div class="port-label" style="width: 80px">上月负工资:</div>
              <div class="port-value">
                {{ wageStaff.lastNegativeWage || '-' }}
              </div>
            </div>
          </template>
          <NoData v-else />
        </el-tab-pane>
      </el-tabs>
    </template> -->
  </el-dialog>
</template>

<style lang="scss" scoped>
.port-item {
  display: flex;
  color: var(--el-text-color-primary);
  margin-bottom: 8px;
  .port-label {
    width: 64px;
    text-align: right;
    margin-right: 8px;
    font-size: 14px;
    line-height: 22px;
    color: var(--el-text-color-secondary);
  }
  .port-value {
    flex: 1;
    font-size: 14px;
    line-height: 22px;
  }
}
.port-item-box {
  display: flex;
  .port-item {
    width: 50%;
    &:first-child {
      margin-right: 12px;
    }
  }
}
</style>
