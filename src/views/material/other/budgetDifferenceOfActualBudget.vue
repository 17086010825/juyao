<!--
 * @Description: 工程预算决算差异表
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2022-02-08 19:04:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:56:34
-->
<template>
  <div>
    <TitleBar class="hz-m20">
      <template #title>工程预算决算差异表</template>
      <template #right>
        <div>
          <el-button v-if="getHexAuth(addBtn, 2)" type="primary" @click="onSubmit">提 交</el-button>
          <el-button v-if="getHexAuth(addBtn, 16)" type="success" @click="onCheck(1)">审 核</el-button>
          <el-button v-if="getHexAuth(addBtn, 32)" type="warning" @click="onCheck(0)">驳 回</el-button>
        </div>
      </template>
    </TitleBar>
    <el-button v-if="getHexAuth(addBtn, 128)" class="hz-ml20 hz-mb20" type="success" @click="actualBudget"
      >决 算</el-button
    >
    <header class="header">
      <div class="info">
        <div>类型: {{ accounts.type === 1 ? '限时' : '闪卖' }}</div>
        <div>合同编号: {{ accounts.dealCode }}</div>
        <div>工程地址: {{ accounts.address }}</div>
        <div>建筑面积: {{ accounts.buildArea }}</div>
        <div>套餐价格: {{ accounts.setmealPrice }}</div>
        <div>预算金额: {{ accounts.budgetAmount }}</div>
        <div>实际花费: {{ accounts.totalAmount }}</div>
        <div>实际差异金额: {{ accounts.differenceAmount }}</div>
        <div>决算时利润: {{ accounts.finalProfit }}</div>
        <div>决算后利润: {{ accounts.extraProfit }}</div>
        <div />
        <div />
      </div>
      <div class="dashed" />
      <div class="info">
        <div>主材差异总金额: {{ accounts.mainDifferenceAmount }}</div>
        <div>轻辅差异总金额: {{ accounts.otherDifferenceAmount }}</div>
        <div>上楼费运费差异总金额: {{ accounts.freightSumAmount }}</div>
        <div>人工费差异总金额: {{ accounts.artificialDifferenceAmount }}</div>
      </div>
      <div class="dashed" />
    </header>
    <!--  主材预决算差异表    -->
    <section class="tableWrap">
      <header class="header">
        <div class="title">主材预决算差异表</div>
        <div class="btn">
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(1)">编 辑</el-button>
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(-1, mainMaterialsList)"
            >保 存</el-button
          >
        </div>
      </header>
      <div class="weight-line" />
      <div class="line" />
      <div class="el-table hz-mt10">
        <el-table ref="tableRef" :data="mainMaterialsList" class="hz-house-table" :max-height="500">
          <el-table-column label="序号" type="index" width="50" />
          <el-table-column label="编码" prop="materialsCode" min-width="100" />
          <el-table-column label="名称" prop="materialsName" min-width="100" />
          <el-table-column label="供应商" prop="materialsSupplierName" min-width="100" />
          <el-table-column label="预算量" prop="budgetCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetCount) }}
            </template>
          </el-table-column>
          <el-table-column label="提料总量" prop="liftingCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.liftingCount) }}
            </template>
          </el-table-column>
          <el-table-column label="收料总量" prop="receivingCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.receivingCount) }}
            </template>
          </el-table-column>
          <el-table-column label="退料总量" prop="returnCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.returnCount) }}
            </template>
          </el-table-column>
          <el-table-column label="调出总量" prop="exportCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.exportCount) }}
            </template>
          </el-table-column>
          <el-table-column label="调入总量" prop="entranceCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.entranceCount) }}
            </template>
          </el-table-column>
          <el-table-column label="合计用料量" prop="totalCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.totalCount) }}
            </template>
          </el-table-column>

          <el-table-column label="预算金额" prop="budgetAmount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际花费" prop="totalAmount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.totalAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际金额差异" prop="differenceAmount" min-width="120" />
          <el-table-column label="系统分析差预算原因" prop="systemCause" min-width="170" />
          <el-table-column label="监理分析差预算原因" prop="supervisorCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 1 && editType === 1" v-model="row.supervisorCause" placeholder="请输入" />
              <div v-else>
                {{ row.supervisorCause }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预算员分析差预算原因" prop="budgeterCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 1 && editType === 2" v-model="row.budgeterCause" placeholder="请输入" />
              <div v-else>
                {{ row.budgeterCause }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="material-total hz-mb10">
        <div>实际金额差异合计: {{ toFixedTwo(accounts.mainDifferenceAmount) }}</div>
      </div>
      <div class="line" />
    </section>
    <!--   轻辅预决算差异表-->
    <section class="tableWrap">
      <header class="header">
        <div class="title">轻辅预决算差异表</div>
        <div class="btn">
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(2)">编 辑</el-button>
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(-2, otherMaterialsList)"
            >保 存</el-button
          >
        </div>
      </header>
      <div class="weight-line" />
      <div class="line" />
      <div class="el-table hz-mt10">
        <el-table ref="tableRef" :data="otherMaterialsList" class="hz-house-table" :max-height="500">
          <el-table-column label="序号" type="index" width="50" />
          <el-table-column label="编码" prop="materialsCode" min-width="100" />
          <el-table-column label="名称" prop="materialsName" min-width="100" />
          <el-table-column label="供应商" prop="materialsSupplierName" min-width="100" />
          <el-table-column label="预算量" prop="budgetCount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetCount) }}
            </template>
          </el-table-column>
          <el-table-column label="提料总量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.returnCount) }}
            </template>
          </el-table-column>
          <el-table-column label="收料总量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.receivingCount) }}
            </template>
          </el-table-column>
          <el-table-column label="退料总量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.returnCount) }}
            </template>
          </el-table-column>
          <el-table-column label="调出总量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.exportCount) }}
            </template>
          </el-table-column>
          <el-table-column label="调入总量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.entranceCount) }}
            </template>
          </el-table-column>
          <el-table-column label="合计用料量" prop="" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.totalCount) }}
            </template>
          </el-table-column>
          <el-table-column label="用料工种" prop="" min-width="100" align="right">
            <template #default="{ row }">
              <div v-if="row.genre === 1">
                {{ row.typeWorks || '-' }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预算金额" prop="AAAA" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际花费" prop="AAAA" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.totalAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际金额差异" prop="differenceAmount" min-width="120" />
          <el-table-column label="系统分析差预算原因" prop="systemCause" min-width="170" />
          <el-table-column label="监理分析差预算原因" prop="supervisorCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 2 && editType === 1" v-model="row.supervisorCause" placeholder="请输入" />
              <div v-else>
                {{ row.supervisorCause }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预算员分析差预算原因" prop="budgeterCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 2 && editType === 2" v-model="row.budgeterCause" placeholder="请输入" />
              <div v-else>
                {{ row.budgeterCause }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="material-total hz-mb10">
        <div>实际金额差异合计: {{ accounts.otherDifferenceAmount }}</div>
      </div>
      <div class="line" />
    </section>
    <!--    运费上楼费预决算差异表-->
    <section class="tableWrap">
      <header class="header">
        <div class="title">运费上楼费预决算差异表</div>
        <div class="btn">
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(3)">编 辑</el-button>
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(-3, accountsFreightList)"
            >保 存</el-button
          >
        </div>
      </header>
      <div class="weight-line" />
      <div class="line" />
      <div class="el-table hz-mt10">
        <el-table ref="tableRef" :data="accountsFreightList" class="hz-house-table" :max-height="500">
          <el-table-column label="类别" prop="genre" min-width="100">
            <template #default="{ row }">
              {{ row.genre === 0 ? '上楼费' : '运费' }}
            </template>
          </el-table-column>
          <el-table-column label="序号" type="index" width="50" />
          <el-table-column label="编码" prop="materialsCode" min-width="100" />
          <el-table-column label="名称" prop="materialsName" min-width="100" />
          <el-table-column label="供应商" prop="materialsSupplierName" min-width="100">
            <template #default="{ row }">
              <div v-if="row.genre !== 1">
                {{ row.materialsSupplierName || '-' }}
              </div>
            </template>
          </el-table-column>

          <el-table-column label="预算金额" prop="AAAA" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际花费" prop="AAAA" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.totalAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际金额差异" prop="differenceAmount" min-width="120" />
          <el-table-column label="系统分析差预算原因" prop="systemCause" min-width="170" />
          <el-table-column label="监理分析差预算原因" prop="supervisorCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 3 && editType === 1" v-model="row.supervisorCause" placeholder="请输入" />
              <div v-else>
                {{ row.supervisorCause }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预算员分析差预算原因" prop="budgeterCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 3 && editType === 2" v-model="row.budgeterCause" placeholder="请输入" />
              <div v-else>
                {{ row.budgeterCause }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="material-total hz-mb10">
        <div>实际金额差异合计: {{ accounts.freightDifferenceAmount }}</div>
      </div>
      <div class="line" />
    </section>
    <!--  人工费预决算差异表-->
    <section class="tableWrap">
      <header class="header">
        <div class="title">人工费预决算差异表</div>
        <div class="btn">
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(4)">编 辑</el-button>
          <el-button v-if="getHexAuth(addBtn, 256)" type="primary" @click="onEditClick(-4, artificialDetailList)"
            >保 存</el-button
          >
        </div>
      </header>
      <div class="weight-line" />
      <div class="line" />
      <div class="el-table hz-mt10">
        <el-table ref="tableRef" :data="artificialDetailList" class="hz-house-table" :max-height="500">
          <el-table-column label="工种" prop="workName" min-width="90" />
          <el-table-column label="性质" prop="natureName" min-width="100" />
          <el-table-column label="工人姓名" prop="manpowerName" min-width="100" />
          <el-table-column label="用工金额" prop="salaryAmount" min-width="100" />
          <el-table-column label="工种人工预算" prop="budgetAmount" min-width="100" align="right">
            <template #default="{ row }">
              {{ toFixedTwo(row.budgetAmount) }}
            </template>
          </el-table-column>
          <el-table-column label="实际金额差异" prop="differenceAmount" min-width="120" />
          <el-table-column label="监理分析差预算原因" prop="supervisorCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 4 && editType === 1" v-model="row.supervisorCause" placeholder="请输入" />
              <div v-else>
                {{ row.supervisorCause }}
              </div>
            </template>
          </el-table-column>
          <el-table-column label="预算员分析差预算原因" prop="budgeterCause" min-width="170">
            <template #default="{ row }">
              <el-input v-if="type === 4 && editType === 2" v-model="row.budgeterCause" placeholder="请输入" />
              <div v-else>
                {{ row.budgeterCause }}
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="material-total hz-mb10">
        <div>实际金额差异合计: {{ accounts.artificialDifferenceAmount }}</div>
      </div>
      <div class="line" />
    </section>
    <!--   决算 -->
    <BudgetDiffAdd v-if="dialog.visible && dialog.type === 0" :data="dialog" @close="onClose" @complete="complete" />
  </div>
</template>

<script setup lang="ts">
import {
  decorationFinalAccountsAccounts,
  decorationFinalAccountsCheckById,
  decorationFinalAccountsEditArtificial,
  decorationFinalAccountsEditFreight,
  decorationFinalAccountsEditMaterials,
  decorationFinalAccountsGetListByDeal,
  decorationFinalAccountsSubmitById,
} from '@/api/renovation'
import BudgetDiffAdd from '@/views/material/components/dialog/BudgetDiffAdd.vue'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'
import '@/views/material/styles/index.scss'

const {
  globalData: { dealId, dealCode, type: dealType },
  state: storeState,
} = useMaterialStore()

const data = reactive({
  type: 0,
  addBtn: false,
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  editType: false, //	明细项编辑按钮权限：0-无修改；1-监理修改；2-预算员修改
  accounts: [], // 工程预决算差异表
  artificialDetailList: [], // 人工费预决算差异表
  mainMaterialsList: [], // 主材预决算差异表
  otherMaterialsList: [], // 轻辅预决算差异表
  accountsFreightList: [], // 运费上楼费预决算差异表
})

const {
  type,
  addBtn,
  editType,
  accounts,
  artificialDetailList,
  mainMaterialsList,
  otherMaterialsList,
  accountsFreightList,
  dialog,
} = toRefs(data)

function onCreated() {
  getList()
}
onCreated()
function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}
async function getList() {
  const res = await decorationFinalAccountsGetListByDeal({
    dealCode,
    dealId,
    type: dealType,
  })
  if (res.code === 200) {
    data.accounts = res.data.accounts || []
    data.artificialDetailList = res.data.artificialDetailList || []
    data.mainMaterialsList = res.data.mainMaterialsList || []
    data.otherMaterialsList = res.data.otherMaterialsList || []
    data.accountsFreightList = res.data.accountsFreightList || []
    data.addBtn = res.data.buttonType
    data.editType = res.data.editType
  }
}

async function actualBudget() {
  const res = await decorationFinalAccountsAccounts({
    dealCode,
    dealId,
    type: data.type,
  })
  if (res.code === 200) {
    getList()
  }
}

function onEditClick(type, rows) {
  if ([-1, -2, -3, -4].includes(type)) {
    let request
    if ([-1, -2].includes(type)) {
      request = decorationFinalAccountsEditMaterials
    } else if (type === -3) {
      request = decorationFinalAccountsEditFreight
    } else if (type === -4) {
      request = decorationFinalAccountsEditArtificial
    }
    ElMessageBox.confirm('确定要修改吗', {
      cancelButtonText: '取消',
      confirmButtonText: '确定',
      type: 'warning',
    })
      .then(() => {
        request(
          rows.map((e) => ({
            ...e,
            editType: data.editType,
          }))
        )
          .then((res) => {
            if (res.code === 200) {
              successMessage('保存成功')
              data.type = 0
            }
          })
          .finally(() => {
            getList()
          })
      })
      .catch(() => {
        getList()
      })
  }
  data.type = type
}

function onSubmit() {
  ElMessageBox.confirm('确定要提交?', {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning',
  })
    .then(() => {
      decorationFinalAccountsSubmitById({
        id: data.accounts.id,
      }).then((res) => {
        if (res.code === 200) {
          successMessage('提交成功')
          getList()
        }
      })
    })
    .catch(() => ({}))
}

function onCheck(type) {
  ElMessageBox.confirm(`确定继续${type === 0 ? '审核' : '驳回'}`, {
    cancelButtonText: '取消',
    confirmButtonText: '确定',
    type: 'warning',
  })
    .then(() => {
      decorationFinalAccountsCheckById({
        id: data.accounts.id,
        checkType: type,
      }).then((res) => {
        if (res.code === 200) {
          successMessage(`${type === 0 ? '审核' : '驳回'}成功`)
          getList()
        }
      })
    })
    .catch(() => ({}))
}
function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
}
// 完成
function complete() {
  onClose()
  getList()
}
</script>

<style lang="scss" scoped>
.header {
  padding: 0 20px;

  .info {
    display: grid;
    grid-template-columns: 1fr 1fr 1fr 1fr;
    grid-gap: 10px;
    font-size: 14px;
    font-family: PingFangSC-Regular, PingFang SC;
    color: #1f2329;
  }

  .dashed {
    margin: 20px 0;
    border-bottom: 1px dashed #ccc;
  }
}

.tableWrap {
  margin-bottom: 50px;

  .header {
    display: flex;
    justify-content: space-between;
    padding: 8px 20px;

    .title {
      font-size: 14px;
      font-family: PingFangSC-Semibold, PingFang SC;
      font-weight: 600;
      color: #3370ff;
    }
  }

  .material-total {
    justify-content: flex-start;
    padding-left: 20px;
    font-size: 14px;
  }
}
</style>
