<!--
 * @Description:工程装修 轻辅提料单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-26 08:32:46
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 17:06:07
-->
<template>
  <div v-loading="loading" class="box">
    <header class="header">
      <TitleBar>
        <template #title>轻辅提料单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <el-button v-if="addBtn" class="hz-ml20 hz-mb20" type="success" @click="openAddDialog">提 料</el-button>
    </header>
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期: {{ '' }}</div>
        <div>单据编号: {{ '' }}</div>
        <div>合同编号: {{ '' }}</div>
        <div>工程地址: {{ '' }}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="tableBox">
        <el-table :data="[]" class="hz-house-table" :height="500" border>
          <el-table-column type="index" width="90px" label="序号" />
          <el-table-column prop="AAAA" min-width="90px" label="编码" />
          <el-table-column prop="AAAA" min-width="90px" label="名称" />
          <el-table-column prop="AAAA" min-width="90px" label="供应商" />
          <el-table-column prop="AAAA" min-width="90px" label="品牌" />
          <el-table-column prop="AAAA" min-width="90px" label="规/型" />
          <el-table-column prop="AAAA" min-width="90px" label="单位" />
          <el-table-column prop="AAAA" min-width="90px" label="预算量" />
          <el-table-column prop="AAAA" min-width="90px" label="已提量" />
          <el-table-column prop="AAAA" min-width="90px" label="可用量" />
          <el-table-column prop="AAAA" min-width="90px" label="本次提量" />
          <el-table-column prop="AAAA" min-width="90px" label="单价" />
          <el-table-column prop="AAAA" min-width="90px" label="金额" />
          <el-table-column prop="AAAA" min-width="90px" label="备注" />
        </el-table>
      </div>

      <div class="line" />
      <div class="flex">
        <div>制单人: {{ '' }}</div>
        <div>工程部文员审核: {{ '' }}</div>
        <div>行政经理审核: {{ '' }}</div>
      </div>
    </div>
    <main v-else>
      <div v-for="(item, index) in list" :key="item.id" class="material_box hz-m-row20 hz-mb60">
        <header class="header">
          <div class="header-title">
            <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
            <DotStatus :has-dot="false" :status="item.exaCode" :options="options">
              {{ item.exaName }}
            </DotStatus>
          </div>
          <!--          <el-button type>导 出</el-button>-->
          <el-button v-if="getHexAuth(item.buttonCode, 2)" type="primary" @click="onSubmitClick(item)">提 交</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 256)" type @click="onUpdateClick(item)">修 改</el-button>
          <el-button v-if="getHexAuth(item.buttonCode, 4)" type="danger" plain @click="onDelete(item, 3)"
            >整单作废</el-button
          >

          <el-button v-if="getHexAuth(item.buttonCode, 16)" type="primary" @click="onCheck(item, 1, '审核')"
            >审 核</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 64)" type="warning" @click="onCheck(item, 3, '反审核')"
            >反审核</el-button
          >
          <el-button v-if="getHexAuth(item.buttonCode, 32)" type="warning" @click="onCheck(item, 2, '驳回')"
            >驳 回</el-button
          >
        </header>
        <div class="bill">
          <div class="flex">
            <div>单据日期:{{ item.billTime }}</div>
            <div>单据编号:{{ item.code }}</div>
            <div>合同编号:{{ item.dealCode }}</div>
            <div>工程地址:{{ item.site }}</div>
          </div>
          <div class="weight-line" />
          <div class="line" />
          <div ref="tableRef" class="table-box">
            <el-table
              :row-class-name="[1, 3].includes(userType) ? rowStyle : ''"
              :cell-style="userType === 2 ? colStyle : {}"
              :data="item.decOtherExamineMasList || []"
              class="hz-house-table"
              border
            >
              <el-table-column type="index" width="70px" label="序号" />
              <el-table-column prop="descriptionCode" min-width="130px" label="编码" show-overflow-tooltip />
              <el-table-column prop="descriptionName" min-width="120px" show-overflow-tooltip label="名称" />

              <el-table-column v-if="showCol(1, 3)" prop="supplierName" min-width="110px" label="供应商" />
              <el-table-column v-if="showCol(1, 3)" prop="brand" min-width="90px" label="品牌" />
              <el-table-column prop="specification" min-width="90px" label="规/型">
                <template #default="{ row }">
                  {{ row.specification || '-' }}
                </template>
              </el-table-column>
              <el-table-column prop="unit" min-width="90px" label="单位" />

              <el-table-column v-if="showCol(1, 3)" prop="budgetNum" min-width="90px" label="预算量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.budgetNum) }}
                </template>
              </el-table-column>
              <el-table-column v-if="showCol(2)" prop="oughtAmount" min-width="90px" label="应提量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.oughtAmount) }}
                </template>
              </el-table-column>
              <el-table-column prop="applyOtherNum" min-width="90px" label="已提量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.applyOtherNum) }}
                </template>
              </el-table-column>
              <el-table-column
                v-if="showCol(1, 3)"
                prop="availableOtherNum"
                min-width="90px"
                label="可用量"
                align="right"
              >
                <template #default="{ row }">
                  {{ toFixedTwo(row.availableOtherNum) }}
                </template>
              </el-table-column>
              <el-table-column prop="thisOtherNum" min-width="90px" label="本次提量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.thisOtherNum) }}
                </template>
              </el-table-column>

              <el-table-column v-if="showCol(2)" prop="isReceived" min-width="90px" label="收料状态">
                <template #default="{ row }">
                  <DotStatus :status="row.isReceived" :options="{ '0': 'fail', '1': 'complete', '2': 'wait' }">
                    <span v-if="row.isReceived === 0">未收料</span>
                    <span v-if="row.isReceived === 1">已收料</span>
                    <span v-if="row.isReceived === 2">部分收料</span>
                  </DotStatus>
                </template>
              </el-table-column>
              <el-table-column v-if="showCol(2)" prop="receivNum" min-width="90px" label="已收料量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.receivNum) }}
                </template>
              </el-table-column>
              <el-table-column v-if="showCol(2)" prop="receivNoNum" min-width="90px" label="待收料量" align="right">
                <template #default="{ row }">
                  {{ toFixedTwo(row.receivNoNum) }}
                </template>
              </el-table-column>

              <el-table-column v-if="showCol(3)" prop="price" min-width="90px" label="单价">
                <template #default="{ row }">
                  {{ row.price || '-' }}
                </template>
              </el-table-column>
              <el-table-column v-if="showCol(3)" prop="amount" min-width="90px" label="金额">
                <template #default="{ row }">
                  {{ row.amount || '-' }}
                </template>
              </el-table-column>
              <el-table-column v-if="showCol(1, 3)" prop="remarks" min-width="90px" label="备注">
                <template #default="{ row }">
                  {{ row.remarks || '-' }}
                </template>
              </el-table-column>
            </el-table>
          </div>

          <div class="line" />
          <div class="flex">
            <div>制单人: {{ item.stylistName || '-' }}</div>
            <div>监理审核: {{ item.supervisorName || '-' }}</div>
            <div>工程部文员审核: {{ item.clerkName || '-' }}</div>
            <div>工程经理审核: {{ item.projectManagerName || '-' }}</div>
            <div>行政经理审核:{{ item.adminManagerName || '-' }}</div>
          </div>
        </div>
      </div>
    </main>

    <!--        0新增 2新增品相-->
    <LightMaterialWithdrawalDialogVue
      v-if="dialog.visible && [0, 2].includes(dialog.type)"
      :data="dialog"
      @close="onClose"
      @commit="onNext"
    />
    <!--  新增第二页  -->
    <LightMaterialWithdrawalEditDialogVue
      v-if="dialog.visible && dialog.type === 1"
      :data="dialog"
      :dialog-type="dialogType"
      :dialog-data="dialogData"
      @close="onClose"
      @add="onPrev"
      @addGoods="onAddGoods"
      @complete="complete"
    />
    <!--    &lt;!&ndash;  选择文员并提交  &ndash;&gt;-->
    <LightMaterialWithdrawalChooseClerkDialogVue
      v-if="dialog.type === 3 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
    <!--  行政经理审核  -->
    <LightMaterialWithdrawalChooseManagerDialogVue
      v-if="dialog.type === 4 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script setup lang="ts">
import { decorationOtherAuditAuthority, decorationOtherQueryOther, decorationOtherSubMitOther } from '@/api/renovation'
import LightMaterialWithdrawalDialogVue from '@/views/material/components/dialog/LightMaterialWithdrawalDialog.vue'
import LightMaterialWithdrawalEditDialogVue from '@/views/material/components/dialog/LightMaterialWithdrawalEditDialog.vue'
import LightMaterialWithdrawalChooseClerkDialogVue from '@/views/material/components/dialog/LightMaterialWithdrawalChooseClerkDialog.vue'
import LightMaterialWithdrawalChooseManagerDialogVue from '@/views/material/components/dialog/LightMaterialWithdrawalChooseManagerDialog.vue'

import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
import '@/views/material/styles/billCard.scss'
import { getHexAuth } from '@/utils/material/utils'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
  // eslint-disable-next-line camelcase
  setLightChainBucket_Data,
} = useMaterialStore()
const tableRef = ref()

const data = reactive({
  list: [],
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  addBtn: false,
  dialogType: 0, // 0新增 1修改
  dialogData: {}, // 修改的时候传的对象
  userType: '', // 用户类型 1-工人端 2-供应商端 3-审核端
  // 超品相样式
  rowStyle({ row }) {
    if (row.isBudget === 1) {
      return 'budget-active'
    }
    return ''
  },
  // 样式
  colStyle({ row, column, rowIndex }) {
    let data = {}
    if (['receivNoNum', 'oughtAmount'].includes(column.property)) {
      data = {
        backgroundColor: '#FFEAEA',
        color: '#1F2329',
      }
    }
    if (['applyOtherNum'].includes(column.property)) {
      data = {
        backgroundColor: '#EAF1FF',
        color: '#1F2329',
      }
    }
    if (['receivNum', 'thisOtherNum'].includes(column.property)) {
      data = {
        backgroundColor: '#EAFFF3',
        color: '#1F2329',
      }
    }
    return data
  },
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'fail',
    4: 'complete',
    5: 'fail',
    6: 'complete',
    7: 'fail',
    8: 'complete',
    9: 'fail',
    10: 'fail',
  },
})
const { list, dialog, addBtn, dialogType, dialogData, userType, rowStyle, colStyle, options } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

function getList() {
  decorationOtherQueryOther({
    dealCode,
    type,
    status: 0,
  }).then((res) => {
    if (res.code === 200) {
      data.list = res.data.decorationOtherList || []
      data.addBtn = res.data.buttonTLFlag
      data.userType = res.data.userType
    }
  })
}

function openAddDialog() {
  data.dialogType = 0
  dialogChange({ visible: true, type: 0 })
}

function onNext() {
  dialogChange({ visible: true, type: 1 })
}

function onPrev() {
  dialogChange({ visible: true, type: 0 })
}

function onAddGoods() {
  dialogChange({ visible: true, type: 2 })
}

function complete() {
  onClose()
  getList()
}

function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
  setLightChainBucket_Data('clear')
}

function onSubmitClick(item) {
  ElMessageBox.confirm('是否继续提交!', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const res = await decorationOtherSubMitOther({
        type,
        dealCode,
        otherCode: item.code,
        buttonFlag: 0,
      })
      if (res.code === 200) {
        successMessage('提交成功')
        complete()
      }
    })
    .catch(() => ({}))
}

function onDelete(item, type) {
  ElMessageBox.confirm('点击将会作废, 是否继续?', '提示', {
    confirmButtonText: '是',
    cancelButtonText: '否',
    type: 'warning',
  })
    .then(async () => {
      const res = await decorationOtherSubMitOther({
        type,
        dealCode,
        otherCode: item.code,
        buttonFlag: type,
      })
      if (res.code === 200) {
        successMessage('作废成功')
        getList()
      }
    })
    .catch(() => ({}))
}

async function onCheck(item, type, typeName) {
  if (item.jobType === 1 && type === 1) {
    dialogChange({ visible: true, type: 4, details: item })
  } else if (type === 1 || type === 2 || type === 3) {
    ElMessageBox.confirm('确定继续吗', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await decorationOtherAuditAuthority({
          dealCode,
          type,
          otherCode: item.code,
          buttonState: type,
        })
        if (res.code === 200) {
          successMessage(`${typeName}成功`)
          complete()
        }
      })
      .catch(() => ({}))
  }
}

async function onUpdateClick(item) {
  const res = await decorationOtherSubMitOther({
    type,
    dealCode,
    otherCode: item.code,
    buttonFlag: 2,
  })
  if (res.code === 200) {
    const data = res.data || []
    //  保存数据
    await setLightChainBucket_Data({
      key: 'material',
      value: data.filter((e) => e.isBudget !== 1),
    })
    await setLightChainBucket_Data({
      key: 'budgetMaterial',
      value: data.filter((e) => e.isBudget === 1),
    })
    data.dialogType = 1
    data.dialogData = item
    dialogChange({ visible: true, type: 1 })
  }
}

function showCol(...type) {
  return type.includes(data.userType)
}

function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}
</script>

<style lang="scss" scoped>
:deep(.budget-active .cell) {
  color: #ff3838 !important;
}
</style>
