<!--
 * @Description: 工程装修-- 主材收料单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-28 17:13:39
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 17:14:52
-->

<template>
  <div>
    <div class="header">
      <TitleBar>
        <template #title>主材收料单</template>
        <template #subtitle>({{ dealCode }})</template>
      </TitleBar>
      <div class="btn-box">
        <el-button v-if="receivingFlag" type="success" @click="openAddDialog">收 料</el-button>
      </div>
    </div>
    <main>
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
          <el-table :data="[]" class="hz-house-table" :height="maxHeight" border>
            <el-table-column type="index" width="90px" label="序号" />
            <el-table-column prop="" min-width="90px" label="工种" />
            <el-table-column prop="" min-width="90px" label="备注" />
          </el-table>
        </div>

        <div class="line" />
        <div class="flex">
          <div>制单人: {{ '' }}</div>
          <div>工程部文员审核: {{ '' }}</div>
          <div>行政经理审核: {{ '' }}</div>
        </div>
      </div>
      <div v-else>
        <div v-for="(item, index) in list" :key="item.id" class="material_box hz-m-row20 hz-mb60">
          <header class="header">
            <div class="header-title">
              <span class="ord" :class="'primary'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
              <span class="header-check-status">
                <slot name="header-check-status">
                  <StatusBar :status="item.checkStatus" :options="checkOptions">
                    {{ (checkStatusEnum.find((e) => String(e.code) === String(item.checkStatus)) || {}).label }}
                  </StatusBar>
                </slot>
              </span>
            </div>
            <div class="btn-box">
              <el-button v-if="getHexAuth(item.buttonCode, 2)" type="primary" @click="onCheck(item, 1)"
                >提 交</el-button
              >
              <el-button v-if="getHexAuth(item.buttonCode, 4)" type="primary" @click="onCheck(item, 2)"
                >审 核</el-button
              >
              <el-button v-if="getHexAuth(item.buttonCode, 8)" type="danger" plain @click="onCheck(item, 3)"
                >整单作废</el-button
              >
              <el-button v-if="getHexAuth(item.buttonCode, 16)" type="warning" @click="onCheck(item, 4)"
                >驳 回</el-button
              >
              <el-button v-if="getHexAuth(item.buttonCode, 32)" type="warning" @click="onCheck(item, 5)"
                >反审核</el-button
              >
              <el-button v-if="getHexAuth(item.buttonCode, 64)" type @click="onUpdateClick(item)">修 改</el-button>
            </div>
          </header>
          <div class="bill">
            <div class="flex hz-mt20">
              <div>单据日期: {{ item.submitTime || '-' }}</div>
              <div>单据编号: {{ item.code || '-' }}</div>
              <div>合同编号: {{ item.dealCode || '-' }}</div>
              <div>工程地址: {{ item.address || '-' }}</div>
            </div>
            <div class="weight-line" />
            <div class="line" />
            <div ref="tableRef" class="table-box">
              <el-table :data="item.receivingDetailVOList" class="hz-house-table" border>
                <el-table-column type="index" width="90px" label="序号" />
                <el-table-column prop="materialsCode" min-width="130px" label="编码" />
                <el-table-column prop="materialsName" min-width="90px" label="名称" />
                <el-table-column prop="brandName" min-width="90px" label="品牌" />
                <el-table-column prop="goodsModel" min-width="90px" label="规/型" />
                <el-table-column prop="goodsUnit" min-width="90px" label="单位" />
                <el-table-column prop="canRecNum" min-width="90px" label="可用量" />
                <el-table-column prop="carryNum" min-width="90px" label="提料量" />
                <el-table-column prop="thisRecNum" min-width="120px" label="本次收料量" />
                <el-table-column prop="unitPrice" min-width="90px" label="单价" />
                <el-table-column prop="amount" min-width="90px" label="金额" />
                <el-table-column prop="remark" min-width="90px" label="备注" />
              </el-table>
              <TitleBar :show-block="false"><template #title>收料图片</template></TitleBar>
              <div class="pic-box hz-p-row20">
                <el-image
                  v-for="(pic, index) in item.imageUrl"
                  :key="index"
                  :src="pic"
                  :preview-src-list="item.imageUrl"
                />
              </div>
            </div>
            <div class="line" />
            <div class="flex">
              <div>制单人: {{ item.submitName || '-' }}</div>
              <div>工程文员审核: {{ item.checkName || '-' }}</div>
            </div>
          </div>
        </div>
      </div>
    </main>
    <!--   选择供应商弹窗 -->
    <MainReceiptMaterialSelectSupplier
      v-if="dialog.type === 0 && dialog.visible"
      :data="dialog"
      :suppliers-enum="suppliersEnum"
      @close="onClose"
      @complete="openAddDialog"
    />
    <!--   添加物料弹窗 -->
    <MainReceiptMaterialAddDialog
      v-if="dialog.type === 1 && dialog.visible"
      :suppliers-enum="suppliersEnum"
      :supplier="supplier"
      :data="dialog"
      @close="onClose"
      @complete="onNext"
    />
    <!--    最终选择物料弹窗-->
    <MainReceiptMaterialChooseDialog
      v-if="dialog.type === 2 && dialog.visible"
      :data="dialog"
      :dialog-type="dialogType"
      :suppliers-enum="suppliersEnum"
      :supplier="supplier"
      @close="onClose"
      @complete="onSaveFinished"
      @add="onPrev"
    />
    <!--  提交(选择审核人)弹窗 -->
    <MainReceiptMaterialCheckDialog
      v-if="dialog.type === 3 && dialog.visible"
      :data="dialog"
      @close="onClose"
      @commit="onSaveFinished"
    />
  </div>
</template>

<script lang="ts" setup>
import {
  mainReceivingAudit,
  mainReceivingEditEcho,
  mainReceivingGetSuppliers,
  mainReceivingList,
} from '@/api/renovation'
import '@/views/material/styles/billCard.scss'
import { getHexAuth } from '@/utils/material/utils'
import MainReceiptMaterialAddDialog from '@/views/material/components/dialog/MainReceiptMaterialAddDialog.vue'
import MainReceiptMaterialSelectSupplier from '@/views/material/components/dialog/MainReceiptMaterialSelectSupplier.vue'
import MainReceiptMaterialChooseDialog from '@/views/material/components/dialog/MainReceiptMaterialChooseDialog.vue'
import MainReceiptMaterialCheckDialog from '@/views/material/components/dialog/MainReceiptMaterialCheckDialog.vue'

import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
  // eslint-disable-next-line camelcase
  setMainReceiptMaterialCheck_Data,
} = useMaterialStore()

const tableRef = ref(null)

const data = reactive({
  status: false,
  maxHeight: null,
  dealCode,
  dealId,
  type, // 1限时 2闪卖
  dialogType: 0, // 0 新增 1修改
  dialog: {
    visible: false,
    details: {},
    type: 1,
  },
  receivingFlag: false, // 新增按钮权限
  list: {},
  supplier: '', // 选中供应商
  suppliersEnum: [], // 供应商枚举
  checkStatusEnum: [
    { code: '0', label: '保存' },
    { code: '1', label: '提交待审核' },
    { code: '2', label: '审核通过' },
    { code: '3', label: '作废' },
    { code: '4', label: '驳回' },
  ],
  checkOptions: {
    0: 'success',
    1: 'primary',
    2: 'success',
    3: 'danger',
    4: 'danger',
  },
})
const {
  status,
  maxHeight,
  dialogType,
  dialog,
  receivingFlag,
  list,
  supplier,
  suppliersEnum,
  checkStatusEnum,
  checkOptions,
} = toRefs(data)

watch(
  () => data.receivingFlag,
  (val) => {
    if (val) {
      getSuppliers()
    }
  }
)

async function onCreated() {
  await getList()
  // 新增按钮存在可以查询供应商
  // if (data.receivingFlag) {
  //   await getSuppliers()
  // }
}
onCreated()

onMounted(() => {
  if (data.status) {
    nextTick(() => {
      // data.maxHeight = this.getTableHeight(tableRef.value, 46 + 14)
    })
  }
})

async function getSuppliers() {
  const res = await mainReceivingGetSuppliers({
    dealCode: data.dealCode,
    dealType: data.type,
  })
  if (res.code === 200) {
    data.suppliersEnum = res.data || []
  }
  return res
}

async function getList() {
  const res = await mainReceivingList({
    dealCode: data.dealCode,
    dealType: data.type,
  })
  if (res.code === 200) {
    data.receivingFlag = res.data.receivingFlag
    data.list = res.data.receivingVOList || []
  }
  return res
}

function dialogChange({ visible, type, details = {} }) {
  data.dialog.visible = visible
  data.dialog.details = details
  data.dialog.type = type
}

function onClose() {
  setMainReceiptMaterialCheck_Data('clear')
  data.dialog.visible = false
  data.dialog.details = {}
}

function openAddDialog(data) {
  data.dialogType = 0
  if (typeof data === 'object' && (globalThis || {}).event === data) {
    dialogChange({ visible: true, type: 0 })
    return
  }
  dialogChange({ visible: true, type: 1 })
  data.supplier = data
}

function onSaveFinished() {
  onClose()
  getList()
}

function onNext() {
  dialogChange({ visible: true, type: 2 })
}

function onPrev() {
  dialogChange({ visible: true, type: 1 })
}

function onCheck(data, type) {
  if ([2, 3, 4, 5].includes(type)) {
    this.$confirm('是否继续!', '提示', {
      confirmButtonText: '确定',
      showCancelButton: '取消',
      type: 'warning',
    })
      .then(async () => {
        const res = await mainReceivingAudit({
          dealCode: data.dealCode,
          recCode: data.code,
          status: type,
          dealType: data.type,
        })
        if (res.code === 200) {
          this.$message.success('操作成功')
          await getList()
        }
      })
      .catch(() => ({}))
  }
  if (type === 1) {
    dialogChange({ visible: true, type: 3, details: { data } })
  }
}

async function onUpdateClick(row) {
  const res: any = await mainReceivingEditEcho({ recCode: row.code })
  if (res.code === 200) {
    data.dialogType = 1
    // 先设置供应商编码
    data.supplier = res.data.supplierCode
    data.suppliersEnum = [
      {
        code: res.data.supplierCode,
        name: res.data.supplierName,
        supplierId: res.data.supplierId,
      },
    ]
    // 将回显的数据存到缓存中
    await setMainReceiptMaterialCheck_Data({
      key: 'material',
      value: res.data.receivingDetailVOList,
    })
    const pics = res.data.imageUrl.map((e) => {
      return {
        fullUrl: e,
      }
    })
    // 存储图片
    await setMainReceiptMaterialCheck_Data({
      key: 'pics',
      value: pics,
    })
    // 存储修改的信息
    await setMainReceiptMaterialCheck_Data({
      key: 'updateInfo',
      value: res.data,
    })
    dialogChange({ visible: true, type: 2 })
  }
}
</script>

<style lang="scss" scoped>
.box {
  background-color: #fff;
  .header {
    padding: 20px;
  }
}

.pic-title {
  height: 40px;
  line-height: 40px;
  padding-left: 20px;
  background-color: rgb(212, 225, 255);
}
.pic-box {
  display: flex;
  grid-gap: 10px;
  flex-wrap: wrap;
  > * {
    max-width: 200px;
    height: 130px;
  }
}
</style>
