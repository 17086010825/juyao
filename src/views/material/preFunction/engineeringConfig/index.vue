<!--
 * @Description: 工程工种人工配置
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-01-11 15:44:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:57:02
-->

<template>
  <div>
    <header class="header">
      <TitleBar>
        <template #title>工程工种人工配置</template>
        <template #subtitle>({{ dealCode }})</template>
        <template #status>
          <div class="hz-p-col10">
            <StatusBar :status="auditCondition" :options="getEngineeringConfigMap()">
              <span v-if="typeName == null">待填写</span>
              <span> {{ typeName }}</span>
            </StatusBar>
          </div>
        </template>
        <template #right>
          <el-button type="info">历史配置详情</el-button>
        </template>
      </TitleBar>
      <div class="btn">
        <el-button v-if="addButtonType" type="success" @click="dialogChange({ visible: true, type: 1 })"
          >新 增
        </el-button>
      </div>
    </header>
    <!--    无数据展示-->
    <div v-if="false" class="bill">
      <div class="weight-line" />
      <div class="line" />
      <main class="main" />
      <div class="line" />
      <div class="flex">
        <div>制单人: {{ '' }}</div>
        <div>行政经理审核: {{ '' }}</div>
      </div>
    </div>
    <div v-else>
      <div class="card">
        <header class="header">
          <div class="left">
            单据编号: <i>{{ billCode }}</i>
          </div>
          <div class="btn-box">
            <el-button v-if="getHexAuth(buttonType, 2)" type="primary" @click="openSubmitDialog">提 交 </el-button>
            <el-button v-if="getHexAuth(buttonType, 128)" type="success" plain @click="onInnerAddClick"
              >添 加
            </el-button>
            <el-button v-if="getHexAuth(buttonType, 256)" type="" plain @click="openUpdateDialog">修 改 </el-button>
            <el-button v-if="getHexAuth(buttonType, 4)" type="danger" plain @click="deleteBill">整单作废 </el-button>
            <el-button v-if="getHexAuth(buttonType, 16)" type="primary" @click="onCheck(1)">审 核 </el-button>
            <el-button v-if="getHexAuth(buttonType, 32)" type="warning" @click="onCheck(2)">驳 回 </el-button>
            <el-button v-if="getHexAuth(buttonType, 64)" type="warning" @click="onCheck(3)">反审核 </el-button>
            <el-button type="">导 出</el-button>
          </div>
        </header>
        <div class="table-header">
          <div>工程地址:{{ address }}</div>
        </div>
        <div class="table-wrap">
          <el-table :data="tableData" border :span-method="arraySpanMethod">
            <el-table-column label="工种" prop="workName" min-width="100" />
            <el-table-column label="性质" prop="natureName" min-width="100" />
            <el-table-column label="序号" prop="serialNumber" min-width="50" />
            <el-table-column label="名称" prop="name" min-width="130" />
            <el-table-column label="参考金额" prop="referencePrice" min-width="130" />
            <el-table-column label="金额" prop="price" min-width="100" align="right">
              <template #default="{ row }">
                {{ toFixedTwo(row.price) }}
              </template>
            </el-table-column>
            <el-table-column label="备注" prop="remark" min-width="300">
              <template #default="{ row }">
                {{ row.remark || '-' }}
              </template>
            </el-table-column>
          </el-table>
        </div>
        <div class="table-footer">
          <div>制单人:{{ addClerkName }}</div>
          <div>行政经理审核:{{ auditName }}</div>
        </div>
      </div>
    </div>
    <!--    新增时选择工种类型和性质的弹窗-->
    <WorkTypeDialog
      v-if="dialog.type === 1 && dialog.visible"
      :data="dialog"
      @dialogChange="dialogChange"
      @commit="onAddClick"
    />
    <!--    新增/修改弹窗 2新增 4 修改-->
    <EngineeringConfigAddDialog
      v-if="[2, 4].includes(dialog.type) && dialog.visible"
      :data="dialog"
      @dialogChange="dialogChange"
      @commit="getList()"
    />
    <!-- 修 改 -->
    <EngineeringConfigUpdateDialog
      v-if="dialog.type === 3 && dialog.visible"
      :data="dialog"
      @dialogChange="dialogChange"
      @update="openUpdateDialogSecond"
      @commit="getList"
    />
    <!--   提交弹窗 -->
    <EngineeringConfigSubmitDialog
      v-if="dialog.type === 5 && dialog.visible"
      :data="dialog"
      @dialogChange="dialogChange"
      @commit="getList"
    />
  </div>
</template>

<script setup lang="ts">
import '@/views/material/styles/index.scss'
import { toFixedTwo } from '@/utils/utils'
import {
  decorationProjectConfigurationAudit,
  decorationProjectConfigurationDeleteById,
  decorationProjectConfigurationGetAdministrationList,
  decorationProjectConfigurationGetVerifyData,
  decorationProjectConfigurationSubmitById,
} from '@/api/renovation'
import WorkTypeDialog from '@/views/material/components/dialog/WorkTypeDialog.vue'
import EngineeringConfigAddDialog from '@/views/material/components/dialog/EngineeringConfigAddDialog.vue'
import EngineeringConfigUpdateDialog from '@/views/material/components/dialog/EngineeringConfigUpdateDialog.vue'
import EngineeringConfigSubmitDialog from '@/views/material/components/dialog/EngineeringConfigSubmitDialog.vue'
import { getHexAuth } from '../../../../utils/material/utils'
import { getEngineeringConfigMap } from '../../hooks'
import useMaterialStore from '@/views/material/store'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
} = useMaterialStore()
const state = reactive({
  dialog: {
    type: 0, // 弹窗类型 1新增前置 2新增 3修改前置 4修改
    details: {}, // 通常是修改时传递的数据
    visible: false, // 控制弹窗显示
    innerAdd: false, // 是否是内部新增
  },
  addButtonType: '',
  address: '',
  addClerkName: '', //
  auditName: '',
  billCode: '',
  billId: '', // 表id
  auditCondition: '', // 审核状态
  typeName: '', // 审核状态字符串
  buttonType: null, // 按钮权限
  tableData: [], // list
  administrationList: [], // 行政经理集合
  late: false, // 页面优化用的
})

const {
  dialog,
  addButtonType,
  address,
  addClerkName,
  auditName,
  billCode,
  billId,
  auditCondition,
  typeName,
  buttonType,
  tableData,
  administrationList,
  late,
} = toRefs(state)

getList()

// 获取单据信息
async function getList() {
  const res: any = await decorationProjectConfigurationGetVerifyData({
    dealCode,
    dealId,
    type,
  })
  if (res.code === 200) {
    console.log(res)
    state.addButtonType = res.data.addButtonType
    state.address = res.data.address
    state.addClerkName = res.data.addClerkName
    state.auditName = res.data.auditName
    state.billCode = res.data.code
    state.billId = res.data.id
    state.tableData = res.data.detailList
    state.buttonType = res.data.buttonType
    state.typeName = res.data.typeName
    state.auditCondition = res.data.auditCondition
  }
}
// 弹窗切换
function dialogChange(
  { visible, type, details = {}, innerAdd = false }: any = {
    visible: false,
  }
) {
  state.dialog.visible = visible
  state.dialog.type = type
  state.dialog.details = details
  state.dialog.innerAdd = innerAdd
}
// 打开新增(外部)
function onAddClick(details) {
  dialogChange({
    visible: true,
    type: 2,
    details,
    innerAdd: state.dialog.innerAdd,
  })
}
// 打开新增(内部)
function onInnerAddClick() {
  dialogChange({
    visible: true,
    type: 1,
    innerAdd: true,
    details: { billId: state.billId },
  })
}
// 打开修改弹窗 (前置)
function openUpdateDialog() {
  dialogChange({
    visible: true,
    type: 3,
    details: { billId: state.billId },
  })
}
// 打开修改弹窗
function openUpdateDialogSecond(data) {
  dialogChange({ visible: true, type: 4, details: data })
}

// 审核 1 反审核 3 驳回2
function onCheck(auditCondition) {
  ElMessageBox.confirm('是否继续执行该操作?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(async () => {
      const params = {
        auditCondition,
        id: state.billId,
      }
      const res = await decorationProjectConfigurationAudit(params)
      if (res.code === 200) {
        successMessage('操作成功')
        await getList()
      }
    })
    .catch(() => ({}))
}
// 整单作废
function deleteBill() {
  ElMessageBox.confirm('整单作废?', '提示', {
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    type: 'warning',
  })
    .then(() => {
      decorationProjectConfigurationDeleteById({ id: state.billId }).then((res) => {
        if (res.code === 200) {
          successMessage('操作成功')
          dialogChange()
          getList()
        }
      })
    })
    .catch(() => ({}))
}
async function openSubmitDialog() {
  const res = await decorationProjectConfigurationGetAdministrationList()
  if (res.code === 200) {
    state.administrationList = res.data
    dialogChange({
      visible: true,
      type: 5,
      details: {
        id: state.billId,
        administrationList: state.administrationList,
      },
    })
  }
}
// 查找下一行 计算需要合并的行数
function selectNext(ppid) {
  let count = 1
  let firstPpidIndex = state.tableData.findIndex((e) => e.ppid === ppid)
  if (firstPpidIndex === state.tableData.length - 1) {
    return [count, 1]
  }
  while (state.tableData[firstPpidIndex + 1].ppid === ppid) {
    firstPpidIndex++
    count++
    if (firstPpidIndex === state.tableData.length - 1) {
      return [count, 1]
    }
  }
  return [count, 1]
}
// 合并单元格
function arraySpanMethod({ row, column, rowIndex, columnIndex }) {
  const spanColNames = ['workName', 'natureName']
  const isSpan = spanColNames.includes(column.property)
  if (isSpan) {
    const ppid = row.ppid
    let nextPpid = ''
    let prevPpid = ''
    if (rowIndex === 0) {
      if (rowIndex === state.tableData.length - 1) {
        return [1, 1]
      }
      nextPpid = state.tableData[rowIndex + 1].ppid
      if (ppid === nextPpid) {
        const res = selectNext(ppid)
        return res
      }
    } else if (rowIndex === state.tableData.length - 1) {
      prevPpid = state.tableData[rowIndex - 1].ppid
      if (ppid === prevPpid) {
        return [0, 0]
      }
    } else {
      nextPpid = state.tableData[rowIndex + 1].ppid
      prevPpid = state.tableData[rowIndex - 1].ppid
      if (ppid === prevPpid) {
        return [0, 0]
      }
      if (ppid === nextPpid) {
        return selectNext(ppid)
      }
    }
  }
}
</script>

<style lang="scss" scoped>
:deep(.hz-house-table td:first-child .cell) {
  padding-left: 12px;
  padding-right: 12px;
}

.header {
  padding: 20px;
}

.main {
  min-height: 300px;
}
</style>
