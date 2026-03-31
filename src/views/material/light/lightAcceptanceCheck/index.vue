<!--
 * @Description: 工程装修-- 轻辅验收单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-28 17:13:39
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 17:14:52
-->

<template>
  <div>
    <TitleBar>
      <template #title>验收单</template>
      <template #subtitle>({{ dealCode }})</template>
    </TitleBar>
    <el-button v-if="buttonType" type="success" class="hz-ml20 hz-mb20" @click="openAdd">新 增</el-button>
    <div v-for="(item, index) in list.length ? list : [{}]" :key="index" class="bill hz-m-row20 hz-mb40">
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
          <DotStatus :has-dot="false" :status="item.checkStatus" :options="options">
            {{ item.checkStatusName }}
          </DotStatus>
        </div>
        <div class="btn-box hz-mr20">
          <!--          [1, 2, 4, 8, 16, 32, 64, 128]//1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核;128新增;修改256；撤销修改：512 出纳付款1024 期初2048 缴纳4096 支出8192-->
          <el-button v-if="getHexAuth(item.buttonType, 2)" type="primary" @click="onSubmit(item)">提 交</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 256)" @click="onUpdate(item)">修 改</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 4)" type="danger" plain @click="onCheck(item, 3)"
            >整单作废</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 16)" type="success" @click="onCheck(item, 1)">审 核</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 32)" type="warning" @click="onCheck(item, 2)">驳 回</el-button>
          <el-button v-if="getHexAuth(item.buttonType, 64)" type="warning" @click="onCheck(item, 4)">反审核</el-button>
        </div>
      </header>
      <div class="flex">
        <div>单据编号: {{ item.code }}</div>
        <div>合同编号: {{ item.dealCode }}</div>
        <div>单据日期: {{ item.createTime }}</div>
        <div>工程地址: {{ item.address }}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="table-box">
        <el-table :data="[item]" class="hz-house-table" border>
          <el-table-column type="index" label="序号" width="70" />
          <el-table-column prop="workName" label="工种" min-width="100" />
          <el-table-column prop="remark" label="备注" min-width="200" />
        </el-table>
        <div class="pic-title">验收图片</div>
        <div class="pic-box">
          <img v-for="(pic, i) in item.images" :key="i" :src="pic.fullUrl" alt="" />
        </div>
      </div>
      <div class="line" />
      <div class="flex">
        <div>制单人: {{ item.createName }}</div>
        <div>行政经理审核: {{ item.managerCheckName }}</div>
      </div>
    </div>
    <LightAcceptanceCheckDialog
      v-if="dialog.visible"
      :dialog-type="dialogType"
      :data="dialog"
      @close="onClose"
      @complete="onComplete"
    />
  </div>
</template>

<script setup lang="ts">
import LightAcceptanceCheckDialog from '@/views/material/components/dialog/LightAcceptanceCheckDialog.vue'
import {
  decorationAcceptanceReceiptAudit,
  decorationAcceptanceReceiptDelete,
  decorationAcceptanceReceiptList,
  decorationAcceptanceReceiptReject,
  decorationAcceptanceReceiptSubmit,
  decorationAcceptanceReceiptUnAudit,
} from '@/api/renovation'
import '@/views/material/styles/index.scss'
import useMaterialStore from '@/views/material/store'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()

const data = reactive({
  list: [],
  dialogType: 0, // 0新增 1修改
  buttonType: false,
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  options: {
    0: 'wait',
    1: 'wait',
    2: 'complete',
    3: 'fail',
  },
})
const { list, dialogType, buttonType, dialog, options } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  decorationAcceptanceReceiptList(dealCode).then((res) => {
    if (res.code === 200) {
      data.list = (res.data.receiptList || []).reverse()
      data.buttonType = res.data.buttonType
    }
  })
}

function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
}

function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}

function openAdd() {
  data.dialogType = 0
  dialogChange({ visible: true })
}

function onComplete() {
  onClose()
  getList()
}
function confirm(callback, type = '执行该操作') {
  ElMessageBox.confirm(`是否继续${type}!`, {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      callback()
    })
    .catch(() => ({}))
}
function onSubmit(item) {
  confirm(() => {
    decorationAcceptanceReceiptSubmit(item.code).then((res) => {
      if (res.code === 200) {
        successMessage('提交成功')
        getList()
      }
    })
  }, '提交')
}

function onCheck(item, type) {
  let request
  if (type === 1) {
    request = decorationAcceptanceReceiptAudit
  }
  if (type === 2) {
    request = decorationAcceptanceReceiptUnAudit
  }
  if (type === 3) {
    request = decorationAcceptanceReceiptDelete
  }
  if (type === 4) {
    request = decorationAcceptanceReceiptReject
  }

  confirm(() => {
    request(item.code).then((res) => {
      if (res.code === 200) {
        successMessage('操作成功')
        getList()
      }
    })
  })
}

function onUpdate(item) {
  data.dialogType = 1
  dialogChange({ visible: true, details: item })
}
</script>

<style lang="scss" scoped>
.bill {
  padding-bottom: 20px;
  box-shadow: 0px 0px 10px 0px rgba(173, 173, 173, 0.5);
  border-radius: 5px;
  border: 1px solid #dbdee9;
  .header {
    display: flex;
    margin-bottom: 20px;
    padding: 20px;
    border-radius: 5px 5px 0px 0px;
    border-bottom: 1px solid #dbdee9;
  }
}
.pic-title {
  height: 40px;
  line-height: 40px;
  padding-left: 20px;
  background-color: rgb(212, 225, 255);
}
.pic-box {
  padding: 10px;
  display: flex;
  grid-gap: 10px;
  > * {
    height: 130px;
  }
}
</style>
