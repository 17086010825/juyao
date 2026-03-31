<!--
 * @Description: 轻辅-运输费付款单-新增 step2
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 16:45:48
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-03-01 13:09:12
-->
<template>
  <el-dialog
    :title="title"
    :model-value="visible"
    :before-close="onCancel"
    top="10vh"
    width="1200px"
    :modal-append-to-body="false"
  >
    <Bill2 :has-row-padding="false">
      <template #content>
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
            :row-class-name="tableRowClassName"
          >
            <el-table-column fixed prop="workName" label="分类" min-width="100" class-name="vertical-middle">
              <template #default="scope">
                <template>
                  {{ scope.row.type === 1 ? '运费' : '上楼费' }}
                </template>
              </template>
            </el-table-column>
            <el-table-column
              fixed
              type="index"
              :index="indexFormat"
              width="70"
              class-name="vertical-middle"
              label="序号"
              align="center"
            />
            <el-table-column fixed prop="descriptionCode" label="编码" min-width="130" class-name="column-danger" />
            <el-table-column fixed prop="descriptionName" label="名称" min-width="100" class-name="column-danger" />
            <el-table-column prop="brand" label="品牌" min-width="100" class-name="column-danger" />
            <el-table-column prop="specification" label="规/型" min-width="100" class-name="column-danger" />
            <el-table-column prop="unit" label="单位" min-width="100" class-name="column-danger" />
            <el-table-column label="本次收料量" min-width="100" align="right" class-name="column-danger">
              <template #default="scope">
                <template>
                  {{ toFixedTwo(scope.row.receivNum) }}
                </template>
              </template>
            </el-table-column>
            <el-table-column label="层价/电梯" min-width="100" align="right" class-name="column-danger">
              <template #default="scope">
                <template>
                  {{ toFixedTwo(scope.row.upElevator) }}
                </template>
              </template>
            </el-table-column>
            <el-table-column label="层价/楼梯" min-width="100" align="right" class-name="column-danger">
              <template #default="scope">
                <template>
                  {{ toFixedTwo(scope.row.upStairs) }}
                </template>
              </template>
            </el-table-column>
            <el-table-column label="费用金额" min-width="100" align="center" class-name="column-danger">
              <template #default="scope">
                <template>
                  <!--                  v-interage="2"-->
                  <el-input v-model="scope.row.amout" placeholder="请输入" />
                </template>
              </template>
            </el-table-column>
            <el-table-column prop="remarks" label="备注" min-width="380" align="center" class-name="column-danger">
              <template #default="scope">
                <!-- 超预算：0-未超预算；1-品项超预算；2-提料超预算 -->
                <el-input
                  v-model="scope.row.remarks"
                  type="text"
                  :placeholder="scope.row.flagOverflow !== 0 ? '必填' : '请输入'"
                  maxlength="20"
                  show-word-limit
                />
              </template>
            </el-table-column>
          </el-table>
          <div class="summary-wrap">
            <div>
              <span>上楼费用合计：</span>
              <span>{{ toFixedTwo(upAmountSummary) }}</span>
            </div>
            <div>
              <span>运费合计：</span>
              <span>{{ toFixedTwo(freightAmountSummary) }}</span>
            </div>
            <div>
              <span>合计金额：</span>
              <span>{{ toFixedTwo(totalAmountSummary) }}</span>
            </div>
            <div>
              <span>抹零金额：</span>
              <span>{{ toFixedTwo(changeAmount) }}</span>
            </div>
            <div>
              <span>应付金额：</span>
              <span>{{ toFixedTwo(handleAmount) }}</span>
            </div>
          </div>
        </div>
      </template>
      <template #footer>
        <div class="footer-content gray">
          <div class="footer-item">供应商编码：{{ baseData.supplierCode || '-' }}</div>
          <div class="footer-item">供应商名称：{{ baseData.supplierName || '-' }}</div>
          <div class="footer-item">付款银行：{{ baseData.supplierBankName || '-' }}</div>
          <div class="footer-item">银行账号：{{ baseData.supplierCard || '-' }}</div>
        </div>
      </template>
    </Bill2>
    <template #footer>
      <footer class="plr32 hz-justify-content-end">
        <!-- <el-button type="success" @click="onAdd">重新选择</el-button> -->
        <div>
          <el-button type="primary" plain @click="onDeduct">抹零金额</el-button>
          <el-button type="default" @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </div>
      </footer>
    </template>

    <!-- 抹零金额 -->
    <LightFreightDebutDialog
      v-if="lightFreightDebutDialog"
      :max-amount="dialogData.maxAmount"
      @determine="handleDebutChange"
      @cancel="lightFreightDebutDialog = false"
    />
  </el-dialog>
</template>

<script lang="ts" setup>
import LightFreightDebutDialog from '@/views/material/components/dialog/LightFreightDebutDialog.vue'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: { lightFreightPayment },
  ClearFreightPayment,
} = useMaterialStore()

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  freightId: {
    type: [String, Number],
    default: '',
  },
})

const emit = defineEmits(['submitAdd', 'cancel'])

const data = reactive<Partial<any>>({
  visible: true,
  baseData: {}, // 供应商以及合计信息
  pos: '',
  spanArr: [],
  tableData: [],
  tableIndex: 0,
  selectUserDialog: false,
  dialogType: '',
  dialogData: {},
  currentCheckedInfo: {}, // 记录当前选择审核人时的table row 和 index, 用于反显审核人姓名、id
  lightFreightDebutDialog: false, // 抹零扣款
})
const {
  visible,
  baseData,
  pos,
  spanArr,
  tableData,
  tableIndex,
  selectUserDialog,
  dialogType,
  dialogData,
  currentCheckedInfo,
  lightFreightDebutDialog,
} = toRefs(data)

const title = computed(() => {
  return props.type === 'add' ? '新增' : '修改'
})

const upAmountSummary = computed(() => {
  const tableData = data.tableData
  const upAmount = tableData
    .filter((v) => v.type === 0)
    .reduce((prev, curr) => {
      prev += Number(curr.amout || 0)
      return prev
    }, 0)
  return Number(upAmount).toFixed(2)
})

const freightAmountSummary = computed(() => {
  const tableData = data.tableData
  const freightAmount = tableData
    .filter((v) => v.type === 1)
    .reduce((prev, curr) => {
      prev += Number(curr.amout || 0)
      return prev
    }, 0)
  return Number(freightAmount).toFixed(2)
})

const totalAmountSummary: any = computed(() => {
  return Number(Number(upAmountSummary.value) + Number(freightAmountSummary.value)).toFixed(2)
})

const changeAmount = computed(() => {
  return data.baseData.changeAmount || 0
})

const handleAmount = computed(() => {
  return Number(totalAmountSummary.value - changeAmount.value).toFixed(2)
})

function onCreated() {
  // 编辑操作时，重新请求数据。防止物料价格发生变化
  if (props.type === 'edit') getList()

  if (props.type === 'add') packageTable()
}
onCreated()

async function getList() {
  const res = await api.lightFreightDetailById({ id: props.freightId })

  if (res.code === 200) {
    const resData = res.data || {}
    data.baseData = { ...resData, activeTab: resData.code }
    setMergeList(
      (resData.detailList || []).map((e) => ({
        ...e,
        amout: e.amount ? e.amount : 0,
      }))
    )
    data.tableData =
      (resData.detailList || []).map((e) => ({
        ...e,
        amout: e.amount ? e.amount : 0,
      })) || []
  }
}

function packageTable() {
  data.spanArr = []
  data.pos = ''

  data.baseData = lightFreightPayment['baseData'] || {}
  const list = convertTableData()
  if (list.length > 0) {
    data.tableData = list
    setMergeList(list)
  }
}

async function onSubmit() {
  const flagOverflowList = data.tableData.filter((v) => v.flagOverflow !== 0)
  if (flagOverflowList.some((v) => !v.remarks)) {
    errorMessage('超预算的品项备注不能为空!')
    return
  }
  if (data.tableData.some((v) => v.amout == null)) {
    errorMessage('费用金额不能为空!')
    return
  }
  const params = {
    ...data.baseData,
    upAmount: upAmountSummary.value,
    freightAmount: freightAmountSummary.value,
    totalAmount: totalAmountSummary.value,
    handleAmount: handleAmount.value,
    detailList: data.tableData, // 0: 上楼费, 1: 运费项,
    freightList: lightFreightPayment['cost'],
  }

  const fetchFun = props.freightId ? api.lightFreightPaymentUpdate : api.lightFreightPaymentSave
  const res = await fetchFun(params)
  if (res.code === 200) {
    ClearFreightPayment()
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onDeduct() {
  data.dialogData = { maxAmount: +totalAmountSummary.value }
  data.lightFreightDebutDialog = true
}

function handleDebutChange(amount) {
  data.lightFreightDebutDialog = false
  data.baseData.changeAmount = amount
  // changeAmount.value = amount
}

function setMergeList(data) {
  for (let i = 0; i < data.length; i++) {
    if (i === 0) {
      data.pos = 0
      data.spanArr.push(1)
    } else {
      // 判断当前元素与上一个元素是否相同
      if (data[i].type === data[i - 1].type) {
        data.spanArr[data.pos] += 1
        data.spanArr.push(0)
      } else {
        data.spanArr.push(1)
        data.pos = i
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
}

function indexFormat(index = 0) {
  return index + 1
}

function tableRowClassName({ row, rowIndex }) {
  if (row.flagOverflow !== 0) {
    return 'danger-row'
  }
  return ''
}

function convertTableData() {
  const lightObj = deepClone(lightFreightPayment)

  // 过滤掉供应商合计信息
  const list = Object.keys(lightObj)
    .filter((v) => v !== 'baseData')
    .map((v) => lightObj[v])
  return list.flat()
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
.summary-wrap {
  display: flex;
  justify-content: flex-end;
  padding: 6px;
  background: #ecf2ff;
  border: 1px solid #b4caff;
  font-size: 14px;
  color: #3370ff;
  font-weight: bold;
  line-height: 22px;
  margin-bottom: 10px;
  div {
    min-width: 150px;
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
  .el-table__body .column-danger .cell {
    // color: #FF3867;
  }
}

:deep() {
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
    padding: 10px 10px;
    height: 100% !important;
    // height: 40px;
    // line-height: 40px;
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

  .el-table .danger-row td {
    &:first-child {
      .cell {
        color: #6d6f73;
      }
    }
    .cell {
      color: #ff3838;
    }
  }
}
</style>
