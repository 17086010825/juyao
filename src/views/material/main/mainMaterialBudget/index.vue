<!--
 * @Description: 主材预算单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 08:50:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:55:24
-->
<template>
  <div ref="comRef" v-loading="loading" class="TabDecorationMainMaterialBudget">
    <header class="hz-pt20">
      <TitleBar>
        <template #title>主材预算单</template>
        <template #subtitle>{{ dealCode }}</template>
        <template #right>
          <div>
            <el-button type="info" @click="openHistoryBill">历史单据</el-button>
          </div>
        </template>
        <template #status>
          <StatusBar :status="auditCondition" :options="typeOptions">
            {{ typename }}
          </StatusBar>
        </template>
      </TitleBar>
    </header>
    <div class="add_btn hz-p-row20">
      <div class="btns">
        <el-button
          v-if="showBtnHandler(128)"
          type="success"
          style="background-color: #1aa259"
          @click="dialogChange({ visible: true, type: 0 }), (dialogType = 0)"
          >新 增
        </el-button>
        <el-button v-if="showBtnHandler(2)" type="primary" @click=";(commitVisible = true), (auditType = 0)"
          >提 交</el-button
        >
        <el-button v-if="showBtnHandler(256)" type="" @click="updateClick">修 改</el-button>
        <el-button v-if="showBtnHandler(16)" type="success" @click="onPass">通 过</el-button>
        <el-button v-if="showBtnHandler(32)" type="warning" @click="checkBill('驳回')">驳 回</el-button>
        <el-button v-if="showBtnHandler(64)" type="warning" @click="checkBill('反审核')">反审核</el-button>
      </div>
      <el-button v-if="showBtnHandler(4)" class="delete" type="danger" @click="checkBill('删除')">整单作废</el-button>
    </div>
    <main class="main">
      <div ref="tableRef">
        <Bill2 :has-footer="true" :sub-total="total">
          <template #header>
            <div>单据日期: {{ timeFilter(createTime) }}</div>
            <div>单据编号: {{ code }}</div>
            <div>
              合同编号: <span v-if="tableData.length">{{ dealCode }}</span>
            </div>
            <div>工程地址: {{ address }}</div>
          </template>
          <template #footer>
            <div>制单人: {{ stylistName }}</div>
            <div>预算员审核: {{ budgeterName }}</div>
            <div>签约店长审核: {{ shopManagerName }}</div>
            <div>行政经理审核: {{ auditName }}</div>
          </template>
          <template #content>
            <div>
              <el-table :height="tableHeight" :span-method="objectSpanMethod" :data="tableData" border>
                <el-table-column min-width="120px" label="功能区域">
                  <template #default="{ row }">
                    {{ row.functionalAreaName }}
                  </template>
                </el-table-column>
                <el-table-column label="序号" type="index" width="80" align="center" />
                <el-table-column label="编码" prop="materialsCode" min-width="150" />
                <el-table-column label="名称" prop="name" min-width="100" />
                <el-table-column label="供应商" prop="supplierName" min-width="80" />
                <el-table-column label="品牌" prop="brand" />
                <el-table-column label="规/型" prop="specification" min-width="80" />
                <el-table-column label="单位" prop="unit" min-width="80" />
                <el-table-column label="已提量" prop="alreadyAmount" min-width="100" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.alreadyAmount) }}
                  </template>
                </el-table-column>
                <el-table-column label="应提量" prop="budgetAmount" min-width="100" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.budgetAmount) }}
                  </template>
                </el-table-column>
                <el-table-column label="单价" prop="price" min-width="90" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.price) }}
                  </template>
                </el-table-column>
                <el-table-column label="金额" prop="subtotal" min-width="90" align="right">
                  <template #default="{ row }">
                    {{ toFixedTwo(row.subtotal) }}
                  </template>
                </el-table-column>
                <el-table-column label="备注" prop="remark" min-width="200">
                  <template #default="{ row }">
                    {{ row.remark || '-' }}
                  </template>
                </el-table-column>
              </el-table>
            </div>
          </template>
        </Bill2>
      </div>
    </main>
    <!--  新增弹窗 选择主材  -->
    <AddDialog
      v-if="dialog.type === 0 && dialog.visible"
      :dialog="dialog"
      @dialogChange="(key, val) => (dialog[key] = val)"
    />
    <!--  新增弹窗2 确认主材  -->
    <AddDialog2
      v-if="dialog.type === 1 && dialog.visible"
      :dialog="dialog"
      @submit="submit"
      @dialogChange="(key, val) => (dialog[key] = val)"
    />
    <!--  提交 -->
    <el-dialog v-model="commitVisible" width="700px" :title="editTitle" :before-close="closeCommitDialog">
      <el-form>
        <el-form-item v-if="isChooseBudgetClerk" label="预算员">
          <el-select v-model="commitForm.subordinateId" style="width: 100%">
            <el-option
              v-for="item in userJobRoles.budgeterList"
              :key="item.userId"
              :value="item.userId"
              :label="item.userName"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="isChooseAdministrationId" label="行政经理">
          <el-select v-model="commitForm.administrationId" style="width: 100%">
            <el-option
              v-for="item in userJobRoles.administrationList"
              :key="item.userId"
              :value="item.userId"
              :label="item.userName"
            />
          </el-select>
        </el-form-item>
        <el-form-item v-if="auditType === 1" label="审核意见">
          <el-input v-model="commitForm.remark" />
        </el-form-item>
      </el-form>
      <footer style="display: flex; justify-content: flex-end">
        <el-button @click="closeCommitDialog">取消</el-button>
        <el-button type="primary" @click="edit">确定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { mainBudgetingAuditOperation, mainBudgetingGetUserJobRoles } from '@/api/renovation'
import { timeFilter, toFixedTwo } from '@/utils/utils'
import useHook from './index'
import useMixin from '@/views/material/hooks/useMinxin'
import AddDialog from '../../components/dialog/MainAddDialog.vue'
import AddDialog2 from '../../components/dialog/MainAddDialog2.vue'
const mixins = useMixin()
const { dialog, confirm, dialogChange, onClose, complete, getHexAuth, findByKey } = mixins

const {
  state,
  showCommitDialog,
  pos,
  type,
  editTitle,
  auditType,
  auditCondition,
  tableMaxHeight,
  tableHeight,
  tableData,
  auditId,
  auditName,
  code,
  auditRemark,
  shopManagerName,
  budgeterName,
  budgeterRemark,
  stylistName,
  createTime,
  address,
  buttonType,
  total,
  dialogType,
  commitVisible,
  isGetHeight,
  showAddDialog,
  showAddDialog2,
  enums,
  userJobRoles,
  commitForm,
  loading,
  dialogLoading,
  typename,
  typeOptions,
  spanArr,
  dealCode,
  dealId,
  allData,

  openHistoryBill,
  getSpanArr,
  objectSpanMethod,
  closeCommitDialog,
  showBtnHandler,
  getList,
  setMainMaterialMenus,
  setPullDownList,
  submit,
  onPass,
  edit,
  updateClick,
  checkBill,
  setMainMaterialData,
  setMainMaterialDetailList,
} = useHook(mixins)

getList() // 获取明细列表
setMainMaterialMenus() // 获取菜单
setPullDownList() // 获取下拉列表

const p1 = mainBudgetingGetUserJobRoles({ auditType: 0 })
const p2 = mainBudgetingGetUserJobRoles({ auditType: 4 })
Promise.all([p1, p2]).then((res) => {
  const r1: any = res[0]
  const r2: any = res[1]
  if (r1.code === 200 && r2.code === 200) {
    state.userJobRoles.budgeterList = r1.data.budgeterList
    state.userJobRoles.administrationList = r2.data.administrationList
  }
})

onMounted(() => {
  nextTick(() => {
    state.isGetHeight = true
  })
})

provide('enums', state.enums)
const sumPrice = computed(() => {
  if (state.tableData.length) {
    return state.tableData.map((ele) => ele.amount * ele.price).reduce((f, el) => f + el)
  }
  return 0
})

const isChooseBudgetClerk = computed(() => {
  return state.auditType === 0 || (state.auditType === 1 && state.auditCondition === 1)
})
const isChooseAdministrationId = computed(() => {
  return state.auditType === 1 && (state.auditCondition === 2 || state.auditCondition === 7)
})
</script>

<style scoped lang="scss">
.TabDecorationMainMaterialBudget {
  //padding:20px;
  height: 100%;
  background-color: #fff;

  .add_btn {
    margin: 20px 0 30px;
    display: flex;

    .btns {
      flex-grow: 1;
    }

    .delete {
      background: #ffffff;
      border-radius: 2px;
      color: #ff3838;
      border: 1px solid #ff3838;
      font-size: 14px;
    }
  }
}

:deep(td) {
  vertical-align: middle !important;
}

:deep(.hz-house-table td:first-child .cell) {
  display: flex;
  padding: 0;
  align-items: center;
  justify-content: center;
}

.history-bill {
  background: #ffffff !important;
  border-radius: 2px;
  border: 1px solid #dbdee9 !important;
  color: #646a73 !important;
  font-size: 14px;
}
</style>
