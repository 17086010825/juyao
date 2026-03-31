<!--
 * @Description:用工单
 * @Version: 1.0
 * @Author: wudongyu
 * @Date: 2021-12-27 10:55:41
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-02 08:17:52
-->
<template>
  <div v-loading="loading">
    <TitleBar>
      <template #title>用工单</template>
      <template #subtitle>({{ dealCode }})</template>
    </TitleBar>
    <el-button class="hz-ml20 hz-mb20" type="success" @click="openAdd">新 增</el-button>
    <!--    default-->
    <div v-if="!list.length" class="bill">
      <div class="flex">
        <div>单据日期: {{ '-' }}</div>
        <div>单据编号: {{ '-' }}</div>
        <div>合同编号: {{ '-' }}</div>
      </div>
      <div class="weight-line" />
      <div class="line" />
      <div ref="tableRef" class="table-box">
        <el-table :data="[]" class="hz-house-table" :height="500" border>
          <el-table-column type="index" width="90px" label="序号" />
          <el-table-column prop="AAAA" min-width="90px" label="工种" />
          <el-table-column prop="AAAA" min-width="90px" label="性质" />
          <el-table-column prop="AAAA" min-width="90px" label="名称" />
          <el-table-column prop="AAAA" min-width="90px" label="单位" />
          <el-table-column prop="AAAA" min-width="90px" label="用工数量" />
          <el-table-column prop="AAAA" min-width="90px" label="备注" />
        </el-table>
      </div>
      <div class="line" />
      <div class="flex">
        <div>制单人: {{ '-' }}</div>
        <div>监理审核: {{ '-' }}</div>
        <div>工程文员审核: {{ '-' }}</div>
        <div>工程经理审核: {{ '-' }}</div>
      </div>
    </div>
    <div
      v-for="(item, index) in list"
      v-else
      :key="item.id"
      class="hz-m-row20 hz-mb40 material-bill-box-shadow material-bill-border"
    >
      <header class="material-bill-header">
        <div class="header-title">
          <span class="ord" :class="'primary hz-mr20'">NO.{{ (index + 1).toString().padStart(2, '0') }}</span>
          <DotStatus :has-dot="false" :status="item.auditCondition" :options="options">
            <span v-show="item.auditCondition === 0">保存</span>
            <span v-show="item.auditCondition === 1">提交待审核</span>
            <span v-show="item.auditCondition === 2">监理通过</span>
            <span v-show="item.auditCondition === 3">监理驳回</span>
            <span v-show="item.auditCondition === 4">文员通过</span>
            <span v-show="item.auditCondition === 5">文员驳回</span>
            <span v-show="item.auditCondition === 6">工程经理通过</span>
            <span v-show="item.auditCondition === 7">工程经理驳回</span>
            <span v-show="item.auditCondition === 8">行政经理通过</span>
            <span v-show="item.auditCondition === 9">行政经理驳回</span>
          </DotStatus>
        </div>
        <div class="btn-box hz-pr20">
          <!--            // 1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核 256:修改,512:撤销修改,-->
          <!--            // 1024:出纳付款,2048:期初,4096:缴纳,8192:支出,16384:出纳收款,32768:确认,65536:反确认,131072:查看历史 1048576 添加费用-->
          <el-button v-if="getHexAuth(item.buttonType, 1 << 20)" type="" plain @click="addCost(item)"
            >添加费用</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 2)" type="primary" @click="onEdit(item, '提交')"
            >提 交</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 256)" type="" plain @click="onEdit(item, '修改')"
            >修改</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 16)" type="primary" @click="onEdit(item, '审核')"
            >审 核</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 32)" type="warning" @click="onEdit(item, '驳回')"
            >驳 回</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 64)" type="warning" @click="onEdit(item, '反审核')"
            >反审核</el-button
          >
          <el-button v-if="getHexAuth(item.buttonType, 4)" type="danger" plain @click="onEdit(item, '删除')"
            >整单作废</el-button
          >
        </div>
      </header>
      <div class="bill">
        <div class="flex hz-mt20">
          <div>单据日期: {{ item.submitTime || '-' }}</div>
          <div>单据编号: {{ item.code || '-' }}</div>
          <div>合同编号: {{ item.dealCode || '-' }}</div>
        </div>
        <div class="weight-line" />
        <div class="line" />
        <div ref="tableRef" class="hz-p-col10">
          <el-table :data="item.dwsdList" class="hz-house-table" border>
            <el-table-column prop="workName" min-width="150px" label="工种">
              <template>
                {{ item.workName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="natureName" min-width="130px" label="性质">
              <template>
                {{ item.natureName || '-' }}
              </template>
            </el-table-column>
            <el-table-column prop="name" min-width="90px" label="名称" />
            <el-table-column prop="unit" min-width="90px" label="单位" />
            <el-table-column prop="useNumber" align="right" min-width="90px" label="用工数量">
              <template #default="{ row }">
                {{ toFixedTwo(row.useNumber) }}
              </template>
            </el-table-column>
            <el-table-column prop="price" align="right" min-width="90px" label="单价">
              <template #default="{ row }">
                {{ toFixedTwo(row.price) }}
              </template>
            </el-table-column>
            <el-table-column prop="amount" min-width="90px" align="right" label="金额">
              <template #default="{ row }">
                {{ toFixedTwo(row.amount) }}
              </template>
            </el-table-column>
            <el-table-column prop="remark" min-width="90px" label="备注" />
          </el-table>
        </div>
        <div class="material-total">
          <div class="hz-mr20">合计: {{ toFixedTwo(item.totalAmount) }}</div>
          <div v-if="item.bondAmount != null" class="hz-mr20">扣除质保金额: {{ toFixedTwo(item.bondAmount) }}</div>
          <div v-if="item.returnMoney != null" class="hz-mr20">应收金额: {{ toFixedTwo(item.returnMoney) }}</div>

          <!--          <div v-if="item.AAA" class="hz-mr20">扣除保证金: {{ item.AAAAA | toFixedTwo }}</div>-->
          <div v-if="item.idlingAmount != null" class="hz-mr20">窝工费: {{ toFixedTwo(item.idlingAmount) }}</div>
          <div v-if="item.rewordsPunishmentsAmount != null" class="hz-mr20">
            惩罚奖励: {{ toFixedTwo(item.rewardsPunishmentsAmount) }}
          </div>
          <div v-if="item.budgetAmount != null" class="hz-mr20">超预算费用费: {{ toFixedTwo(item.budgetAmount) }}</div>
          <div v-if="item.payableAmount != null" class="hz-mr20">应付金额: {{ toFixedTwo(item.payableAmount) }}</div>
        </div>
        <TitleBar :show-block="false">
          <template #title>用工图片</template>
        </TitleBar>
        <div class="hz-p-row20">
          <div style="display: flex; grid-gap: 10px; flex-wrap: wrap">
            <el-image
              v-for="pic in item.dwspList"
              :key="pic.id"
              style="width: 100px; height: 100px"
              :src="pic.url"
              :preview-src-list="item.dwspList.map((e) => e.url)"
            />
          </div>
        </div>
        <div class="line hz-mt10" />
        <div class="flex hz-h50">
          <div>制单人: {{ item.manpowerName || '-' }}</div>
          <div>监理审核: {{ item.supervisorName || '-' }}</div>
          <div>工程文员审核: {{ item.clerkName || '-' }}</div>
          <div>工程经理审核: {{ item.projectManagerName || '-' }}</div>
          <div>行政经理审核: {{ item.adminManagerName || '-' }}</div>
        </div>
        <div class="flex material-bill-bottom hz-h65">
          <div>工程地址：{{ item.address || '-' }}</div>
          <div>工人姓名：{{ item.manpowerName || '-' }}</div>
          <div>联系电话：{{ item.manpowerPhone || '-' }}</div>
          <div>收款账号：{{ item.manpowerCard || '-' }}</div>
          <div>收款银行：{{ item.manpowerBankName || '-' }}</div>
        </div>
      </div>
    </div>
    <!--  选择项目地址 新增前  -->
    <UserWokerChoose
      v-if="dialog.visible && dialog.type === -1"
      :data="dialog"
      :user-info="userInfo"
      @close="onClose"
      @complete="onAdd"
    />
    <!--    新增/修改 -->
    <UserWorkerDialog
      v-if="dialog.visible && dialog.type === 0"
      :add-info="addInfo"
      :data="dialog"
      :dialog-type="dialogType"
      @close="onClose"
      @complete="complete"
    />
    <!--    添加费用  -->
    <UseWorkerAddCost v-if="dialog.visible && dialog.type === 1" :data="dialog" @close="onClose" @complete="complete" />
    <!--  选择下一级审核人  -->
    <UserWorkerPer
      v-if="dialog.visible && dialog.type === 2"
      :data="dialog"
      :list="checkList"
      :dialog-type="dialogType"
      @close="onClose"
      @complete="complete"
    />
  </div>
</template>

<script setup lang="ts">
import UserWorkerDialog from '@/views/material/components/dialog/UserWorkerDialog.vue'
import UseWorkerAddCost from '@/views/material/components/dialog/UseWorkerAddCost.vue'
import UserWokerChoose from '@/views/material/components/dialog/UserWokerChoose.vue'
import UserWorkerPer from '@/views/material/components/dialog/UserWorkerPer.vue'
import '@/views/material/styles/index.scss'

import {
  decorationWorkuseSingDeleteByUsername,
  decorationWorkuseSingleCheckById,
  decorationWorkuseSingleGetAddOneListByVo,
  decorationWorkuseSingleGetDecorationWSPage,
  decorationWorkuseSingleSubmitByUsername,
} from '@/api/renovation'

import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const data = reactive({
  listData: {}, // 职务枚举
  list: [], // 列表
  addFlag: false,
  userInfo: {}, // 工人信息
  addInfo: {}, // 新增选择项内容
  dialogType: '', // 0新增 1修改
  checkList: [], // 当前审核人列表
  form: {
    picList: [],
  },
  dialog: {
    visible: false,
    details: {},
    type: '',
  },
  // 状态：0-保存；1-提交待审核；2-监理通过；3-监理驳回；4-文员通过；5-文员驳回；6-工程经理通过；7-工程经理驳回；8-行政经理通过；9-行政经理驳回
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
  },
})
const { listData, list, addFlag, userInfo, addInfo, dialogType, checkList, form, dialog, options } = toRefs(data)
function onCreated() {
  getList()
}
onCreated()

async function getList() {
  const res = await decorationWorkuseSingleGetDecorationWSPage({
    type,
    dealId,
    dealCode,
    current: 1,
    size: 5000,
    status: 0,
  })
  if (res.code === 200) {
    data.addFlag = res.data.addType
    data.list = res.data.dwsList.records
    data.listData = res.data.decorationJobVo
  }
}

async function openAdd() {
  // 第一步 查询验收单
  const addFirst = await decorationWorkuseSingleGetAddOneListByVo({
    dealCode,
    dealId,
    type,
  })
  if (addFirst.code === 200) {
    data.userInfo = addFirst.data
    dialogChange({ visible: true, type: -1 })
  }
}

function onAdd(data = {}) {
  data.addInfo = data
  data.dialogType = 0
  dialogChange({ visible: true, type: 0 })
}

function onEdit(item, type) {
  if (type === '修改') {
    data.dialogType = 1
    data.addInfo = { id: item.id }
    dialogChange({ visible: true, type: 0 })
  }
  if (type === '提交') {
    confirm(async () => {
      const res = await decorationWorkuseSingleSubmitByUsername({
        id: item.id,
      })
      if (res.code === 200) {
        successMessage('提交成功')
        await getList()
      }
    }, type)
  }
  if (type === '删除') {
    confirm(async () => {
      const res = await decorationWorkuseSingDeleteByUsername({
        id: item.id,
      })
      if (res.code === 200) {
        successMessage('删除成功')
        await getList()
      }
    }, type)
  }
  if (type === '审核') {
    // 监理审核
    if ([1, 5].includes(item.auditCondition)) {
      data.checkList = data.listData.clerkList || []
      dialogChange({ visible: true, type: 2, details: item })
    }
    // 文员审核
    if ([2, 7].includes(item.auditCondition)) {
      // 不超预算文员终审
      if (item.flagBudget !== 1) {
        confirm(async () => {
          const res = await decorationWorkuseSingleCheckById({
            id: item.id,
            auditType: 1,
          })
          if (res.code === 200) {
            successMessage('审核成功')
            await getList()
          }
        }, type)
        // 超预算选择工程经理
      } else {
        data.checkList = data.listData.projectManagerList || []
        dialogChange({ visible: true, type: 2, details: item })
      }
    }
    // 工程经理审核
    if ([4, 9].includes(item.auditCondition)) {
      data.checkList = data.listData.adminManagerList || []
      dialogChange({ visible: true, type: 2, details: item })
    }
    // 行政经理审核
    if ([6].includes(item.auditCondition)) {
      confirm(async () => {
        const res = await decorationWorkuseSingleCheckById({
          id: item.id,
          auditType: 1,
        })
        if (res.code === 200) {
          successMessage('审核成功')
          await getList()
        }
      }, type)
    }
  }
  if (type === '驳回') {
    confirm(async () => {
      const res = await decorationWorkuseSingleCheckById({
        id: item.id,
        auditType: 2,
      })
      if (res.code === 200) {
        successMessage('驳回成功')
        await getList()
      }
    }, type)
  }
  if (type === '反审核') {
    confirm(async () => {
      const res = await decorationWorkuseSingleCheckById({
        id: item.id,
        auditType: 3,
      })
      if (res.code === 200) {
        successMessage('反审核成功')
        await getList()
      }
    }, type)
  }
}

function addCost(item) {
  dialogChange({ visible: true, type: 1, details: item })
}

function dialogChange({ visible = false, type, details }: any = { visible: false }) {
  data.dialog.visible = visible
  data.dialog.type = type
  data.dialog.details = details
}

function onClose() {
  data.dialog.visible = false
  data.dialog.details = {}
}

function complete() {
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
</script>

<style lang="scss" scoped></style>
