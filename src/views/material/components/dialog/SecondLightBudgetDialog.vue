<!--
 * @Description:轻辅人工预算单-新增 step 2
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2021-12-28 08:07:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-22 14:07:21
-->
<template>
  <!-- <div> -->
  <el-dialog
    v-model="visible"
    title="新增"
    :before-close="onCancel"
    top="10vh"
    width="1200px"
    :modal-append-to-body="false"
  >
    <div id="table-left">
      <el-table
        ref="tableLeft"
        v-loading="loading"
        class="hz-house-table"
        border
        row-key="uuid"
        :data="tableData"
        :max-height="500"
        :span-method="objectSpanMethod"
      >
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
        <el-table-column fixed prop="detailType" label="二级分类" min-width="100" class-name="vertical-middle">
          <template #default="scope">
            {{ dict.detailType[scope.row.detailType] || '-' }}
          </template>
        </el-table-column>
        <el-table-column fixed prop="materialsCode" label="编码" min-width="130" />
        <el-table-column fixed prop="materialsName" label="名称" min-width="100" />
        <el-table-column prop="supplierName" label="供应商" min-width="100" />
        <el-table-column prop="brand" label="品牌" min-width="100" />
        <el-table-column prop="specification" label="规/型" min-width="100" />
        <el-table-column prop="unit" label="单位" min-width="100" />
        <el-table-column label="应提量" min-width="100">
          <template #default="scope">
            <!-- 应提量 仅轻辅可以填写 -->
            <template v-if="scope.row.detailType === 1">
              <!--                  v-interage-->
              <el-input v-model="scope.row.oughtAmount" placeholder="必填项" />
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>
        <el-table-column label="预算量" min-width="100" align="center">
          <template #default="scope">
            <!-- 预算量 仅轻辅可以填写 -->
            <template v-if="scope.row.detailType === 1">
              <!--                  v-interage="2"-->
              <el-input
                v-model="scope.row.amount"
                placeholder="必填项"
                @change="handleCalculateAmount('amount', scope.row, scope.$index)"
              />
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>
        <el-table-column label="单价" min-width="100" align="right">
          <template #default="scope">
            <!-- 物料单价 仅轻辅需要展示 -->
            <template v-if="scope.row.detailType === 1">
              {{ toFixedTwo(scope.row.price) }}
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>
        <el-table-column label="预算金额" min-width="100" align="right">
          <template #default="scope">
            <!-- 预算金额 运费项和人工费需要展示 -->
            <template v-if="[2, 3].includes(scope.row.detailType)">
              <!--                  v-interage="2"-->
              <el-input v-model="scope.row.subtotal" placeholder="必填项" />
            </template>
            <!-- 预算金额 仅轻辅不能修改 -->
            <template v-else>{{ toFixedTwo(scope.row.subtotal) }}</template>
          </template>
        </el-table-column>
        <el-table-column prop="upElevator" label="每层价位(电梯)" min-width="120" align="right">
          <template #default="scope">
            <!--电梯 仅轻辅需要展示 -->
            <template v-if="scope.row.detailType === 1">
              <!-- 存在上楼费且上楼方式为电梯=>格式化数据, 否则展示 '-' -->
              <template v-if="scope.row.upType === 1 && scope.row.upElevatorOrStairs === 1">
                {{ toFixedTwo(scope.row.upElevator) }}
              </template>
              <template v-else>-</template>
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>
        <el-table-column prop="upStairs" label="每层价位(楼梯)" min-width="120" align="right">
          <template #default="scope">
            <!--楼梯 仅轻辅需要展示 -->
            <template v-if="scope.row.detailType === 1">
              <!-- 存在上楼费且上楼方式为楼梯=>格式化数据, 否则展示 '-' -->
              <template v-if="scope.row.upType === 1 && scope.row.upElevatorOrStairs === 2">
                {{ toFixedTwo(scope.row.upStairs) }}
              </template>
              <template v-else>-</template>
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>

        <el-table-column label="上楼数量" min-width="110" align="center">
          <template #default="scope">
            <!-- 上楼数量 仅轻辅才展示 -->
            <template v-if="scope.row.detailType === 1">
              <!-- 存在上楼费时，必填 -->
              <template v-if="scope.row.upType === 1">
                <!--                    v-interage-->
                <el-input
                  v-model="scope.row.upAmount"
                  placeholder="必填项"
                  @change="handleCalculateUpAmount('upAmount', scope.row, scope.$index)"
                />
              </template>
              <template v-else>-</template>
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>

        <el-table-column label="上楼费" min-width="110" align="center">
          <template #default="scope">
            <!-- 上楼费 仅轻辅&&存在上楼费 才展示金额 -->
            <template v-if="scope.row.detailType === 1 && scope.row.upType === 1">
              {{ toFixedTwo(scope.row.upSubtotal) }}
            </template>
            <template v-else>-</template>
          </template>
        </el-table-column>
        <el-table-column prop="remark" label="备注" min-width="380" align="center">
          <template #default="scope">
            <el-input v-model="scope.row.remark" type="text" placeholder="请输入" maxlength="20" show-word-limit />
          </template>
        </el-table-column>
        <!-- 文职审核 -->
        <el-table-column prop="clerkName" label="审核人" min-width="120" class-name="vertical-middle">
          <template #default="scope">
            <template v-if="scope.row.clerkName">
              <div class="verify-info" @click="onUpdateUser(scope.row)">
                <span>{{ scope.row.clerkName || '-' }}</span>
                <i class="el-icon-edit" />
              </div>
            </template>
            <template v-else>
              <el-link type="primary" @click="onSelectUser(scope.row)">选择审核人</el-link>
            </template>
          </template>
        </el-table-column>
        <el-table-column prop="EEEEE" label="操作" min-width="80" align="center">
          <template #default="scope">
            <!-- 人工费不能删除 -->
            <template v-if="scope.row.detailType === 3">-</template>
            <el-link v-else type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
          </template>
        </el-table-column>
      </el-table>
    </div>
    <template #footer>
      <el-button type="success" @click="onAdd">添加</el-button>
      <div>
        <el-button type="default" @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>

    <!-- 选择审核人 -->
    <SelectUserDialog
      v-if="selectUserDialog"
      ref="selectUseRef"
      :deal-id="dealId"
      :deal-code="dealCode"
      :deal-type="dealType"
      :type="dialogType"
      :data="dialogData"
      @determine="onUserChecked"
      @cancel="selectUserDialog = false"
    />
  </el-dialog>
</template>

<script setup lang="ts">
import { toFixedTwo } from '@/utils/utils'
import { deepClone } from '@hz_org/utils'
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import { generateUUID } from '@/views/material/hooks'
import { isLoading as loading } from '@/utils/http'
import useMaterialStore from '@/views/material/store'

import SelectUserDialog from '@/views/material/components/dialog/SelectUserDialog.vue'
import { errorMessage, successMessage } from '@/utils/message'

const {
  state: { lightWorkerBudget },
  SetLightWorkerBudgetObj,
  SetLightWorkerBudget,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  dealType: {
    type: Number,
    required: true,
  },
  dealId: {
    type: Number,
    required: true,
  },
  dealCode: {
    type: String,
    required: true,
  },
})

const emit = defineEmits(['submitAdd', 'continueAdd', 'cancel'])

const data = reactive<Partial<any>>({
  visible: true,
  pos: '' as any,
  pos2: '' as any,
  pos3: '' as any,
  spanArr: [],
  spanArr2: [],
  spanArr3: [],
  tableData: [],
  tableIndex: 0,
  selectUserDialog: false,
  dialogType: '',
  dialogData: {},
  currentCheckedInfo: {}, // 记录当前选择审核人时的table row 和 index, 用于反显审核人姓名、id
})
const {
  visible,
  pos,
  pos2,
  pos3,
  spanArr,
  spanArr2,
  spanArr3,
  tableData,
  tableIndex,
  selectUserDialog,
  dialogType,
  dialogData,
  currentCheckedInfo,
} = toRefs(data)

function onCreated() {
  // 编辑操作时，重新请求数据。防止物料价格发生变化
  if (props.type === 'edit') getList()

  if (props.type === 'add') packageTable()
}
onCreated()

async function getList() {
  const params = {
    type: props.dealType,
    dealId: props.dealId,
    dealCode: props.dealCode,
  }
  const res = await api.getUpdateLightBudget(params)
  if (res.code === 200) {
    let resData = res.data || []
    resData = resData.filter((e) => {
      return !['0000000000000', '--'].includes(String(e.materialsCode))
    })
    const list = resData.map((v) => ({
      ...v,
      clerkMerge: v.detailType === 3 ? 1 : 2,
      uuid: v.id || generateUUID(),
    }))

    setMergeList(list)
    data.tableData = list

    data.tableData = convertTableClerkData()
    const storeObj = convertTableToStore()
    SetLightWorkerBudgetObj(storeObj)
  }
}

function packageTable() {
  data.spanArr = []
  data.spanArr2 = []
  data.spanArr3 = []
  data.pos = ''
  data.pos2 = ''
  data.pos3 = ''

  const list = convertTableData()
  if (list.length > 0) {
    data.tableData = list
    setMergeList(list)
  }
}

async function onSubmit() {
  const tableData = convertTableClerkData()
  const params = {
    dealId: props.dealId,
    type: props.dealType,
    dealCode: props.dealCode,
    dobdList: tableData,
  }
  const res = await api.lightWorkerBudgetSave(params)
  if (res.code === 200) {
    // 新增成功后将store置空
    SetLightWorkerBudget({})
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onAdd() {
  data.tableData = convertTableClerkData()
  const storeObj = convertTableToStore()
  SetLightWorkerBudgetObj(storeObj)
  emit('continueAdd')
}

function onDelete(index, row) {
  const lightWorkerBudgetRaw = deepClone(lightWorkerBudget)

  // 轻辅
  if (row.detailType === 1) {
    const list = lightWorkerBudgetRaw[`material_${row.work}`] || []
    const delIndex = list.findIndex((v) => v.uuid === row.uuid)
    list.splice(delIndex, 1)
    SetLightWorkerBudget({
      key: `material_${row.work}`,
      value: list,
    })
  }

  // 运费项
  if (row.detailType === 2) {
    const list = lightWorkerBudgetRaw[`cost_${row.work}`]
    const delIndex = list.findIndex((v) => v.uuid === row.uuid)
    list.splice(delIndex, 1)
    SetLightWorkerBudget({
      key: `cost_${row.work}`,
      value: list,
    })
  }

  // 人工费
  if (row.detailType === 3) {
    const list = lightWorkerBudgetRaw[`man_${row.work}`]
    const delIndex = list.findIndex((v) => v.uuid === row.uuid)
    list.splice(delIndex, 1)
    SetLightWorkerBudget({
      key: `man_${row.work}`,
      value: list,
    })
  }

  packageTable()
}

function onUpdateUser(row) {
  data.currentCheckedInfo = row
  data.dialogType = 'edit'
  data.dialogData = row
  data.selectUserDialog = true
}

function onSelectUser(row) {
  data.currentCheckedInfo = row
  data.dialogType = 'add'
  data.dialogData = row
  data.selectUserDialog = true
}

function onUserChecked(record = {}) {
  data.selectUserDialog = false
  const row = data.currentCheckedInfo
  const current = data.tableData.find((v) => v.uuid === row.uuid) || {}
  data.tableData.forEach((v, i) => {
    // 轻辅、运费项 同一个人审核 [1, 2].includes(current.detailType)
    if (current.detailType === 1 && (v.detailType === 1 || v.detailType === 2) && v.work === current.work) {
      data.tableData[i].clerkName = record.userName
      data.tableData[i].clerkId = record.userId
    }

    // 人工费 单独一个人审核
    if (current.detailType === 3 && v.detailType === 3 && v.work === current.work) {
      data.tableData[i].clerkName = record.userName
      data.tableData[i].clerkId = record.userId
    }
  })
}

function handleCalculateAmount(key, row, index) {
  if (!Number.isNaN(row.amount) && !Number.isNaN(row.price)) {
    data.tableData[index].subtotal = Number(row.amount * row.price).toFixed(2)
  }
}

function handleCalculateUpAmount(key, row, index) {
  if (+row.upAmount > 99) {
    data.tableData[index].upAmount = 99
    return errorMessage('上楼数量不能大于99层')
  }
  // 上楼方式：电梯
  if (row.upElevatorOrStairs === 1 && !Number.isNaN(row.upAmount) && !Number.isNaN(row.upElevator)) {
    data.tableData[index].upSubtotal = Number(row.upAmount * row.upElevator).toFixed(2)
  }

  // 上楼方式：楼梯
  if (row.upElevatorOrStairs === 2 && !Number.isNaN(row.upAmount) && !Number.isNaN(row.upStairs)) {
    data.tableData[index].upSubtotal = Number(row.upAmount * row.upStairs).toFixed(2)
  }
}

function setMergeList(paramData) {
  for (let i = 0; i < paramData.length; i++) {
    if (i === 0) {
      data.pos = 0
      data.pos2 = 0
      data.pos3 = 0
      data.spanArr.push(1)
      data.spanArr2.push(1)
      data.spanArr3.push(1)
    } else {
      // 判断当前元素与上一个元素是否相同
      if (paramData[i].workName === paramData[i - 1].workName) {
        data.spanArr[data.pos] += 1
        data.spanArr.push(0)
      } else {
        data.spanArr.push(1)
        data.pos = i
      }

      // 判断当前元素与上一个元素是否相同
      if (paramData[i].detailType === paramData[i - 1].detailType) {
        // 同意工种，不同二级分类，不能进行合并
        if (paramData[i].workName === paramData[i - 1].workName) {
          data.spanArr2[data.pos2] += 1
          data.spanArr2.push(0)
        } else {
          data.spanArr2.push(1)
          data.pos2 = i
        }
      } else {
        data.spanArr2.push(1)
        data.pos2 = i
      }

      // 判断当前元素与上一个元素是否相同(审核人)
      if (
        paramData[i].clerkMerge === paramData[i - 1].clerkMerge &&
        paramData[i].workName === paramData[i - 1].workName
      ) {
        data.spanArr3[data.pos3] += 1
        data.spanArr3.push(0)
      } else {
        data.spanArr3.push(1)
        data.pos3 = i
      }
    }
  }
}

function objectSpanMethod({ row, column, rowIndex, columnIndex }) {
  if (columnIndex === 0 || columnIndex === 1) {
    const _row = data.spanArr[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }

  if (columnIndex === 2) {
    const _row = data.spanArr2[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }

  if (column.property === 'clerkName') {
    const _row = data.spanArr3[rowIndex]
    const _col = _row > 0 ? 1 : 0
    return {
      rowspan: _row,
      colspan: _col,
    }
  }
}

function indexFormat(index) {
  let i = 0
  const formatArr = data.spanArr.map((v) => {
    if (v > 0) i++
    return v > 0 ? i : 0
  })
  return formatArr[index]
}

function convertTableClerkData() {
  const workList = [...new Set(data.tableData.map((v) => v.work))]
  const tableData = data.tableData
  workList.forEach((w) => {
    // 同一工种，轻辅和运费项公用同一个审核人
    const currentLight =
      tableData.find((v) => v.clerkId && (v.detailType === 1 || v.detailType === 2) && v.work === w) || {}

    // 人工费 单独使用一个审核人
    const currentMan = tableData.find((v) => v.clerkId && v.detailType === 3 && v.work === w) || {}

    tableData.forEach((item, index) => {
      // 轻辅和运费项
      if (item.work === currentLight.work && (item.detailType === 1 || item.detailType === 2)) {
        tableData[index].clerkId = item.clerkId || currentLight.clerkId
        tableData[index].clerkName = item.clerkName || currentLight.clerkName
      }

      // 人工费
      if (item.work === currentMan.work && item.detailType === 3) {
        tableData[index].clerkId = item.clerkId || currentMan.clerkId
        tableData[index].clerkName = item.clerkName || currentMan.clerkName
      }
    })
  })
  return tableData
}

function convertTableToStore() {
  const workList = [...new Set(data.tableData.map((v) => v.work))]
  const storeObj = {}

  const tableData = data.tableData
  workList.forEach((w) => {
    // 同一工种，轻辅和运费项公用同一个审核人
    const currentLight = tableData.find((v) => v.clerkId && v.detailType === 1 && v.work === w) || {}
    storeObj[`material_${w}`] = tableData
      .filter((v) => v.detailType === 1 && v.work === w)
      .map((v) => ({
        ...v,
        clerkId: v.clerkId || currentLight.clerkId,
        clerkName: v.clerkName || currentLight.clerkName,
      }))

    // 运费
    storeObj[`cost_${w}`] = tableData
      .filter((v) => v.detailType === 2 && v.work === w)
      .map((v) => ({
        ...v,
        clerkId: v.clerkId || currentLight.clerkId,
        clerkName: v.clerkName || currentLight.clerkName,
      }))

    // 人工费 单独使用一个审核人
    const currentMan = tableData.find((v) => v.clerkId && v.detailType === 1 && v.work === w) || {}
    storeObj[`man_${w}`] = tableData
      .filter((v) => v.detailType === 3 && v.work === w)
      .map((v) => ({
        ...v,
        clerkId: v.clerkId || currentMan.clerkId,
        clerkName: v.clerkName || currentMan.clerkName,
      }))
  })
  return storeObj
}

function convertTableData() {
  const lightObj = deepClone(lightWorkerBudget)
  console.log(lightObj)
  // 过滤掉运费项
  const list = Object.keys(lightObj).map((v) => lightObj[v])
  return list.flat().map((v) => ({ ...v, clerkMerge: v.detailType === 3 ? 1 : 2 }))
}

function onCancel() {
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.verify-info {
  display: flex;
  justify-content: flex-start;
  align-items: center;
  &:hover {
    cursor: pointer;
  }
  i {
    color: #3370ff;
    font-weight: bold;
    padding: 4px 10px;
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
  .table-header {
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .header-item {
      flex: 1;
    }
  }
  .table-box {
    padding-bottom: 0 !important;
  }
  .footer-content {
    height: 40px;
    line-height: 40px;
    display: flex;
    justify-content: flex-start;
    align-items: center;
    .footer-item {
      flex: 1;
    }
  }
  .el-dialog__header {
    padding: 16px 32px !important;
  }
  .el-dialog__body {
    padding-bottom: 14px !important;
  }
  .el-dialog__footer footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
  }
}
</style>
