<!--
 * @Description: 调拨单-新增 step2
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-02-10 10:15:18
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-10 17:22:47
-->
<template>
  <el-dialog
    :title="title"
    :model-value="visible"
    :before-close="onCancel"
    :close-on-press-escape="false"
    top="10vh"
    width="1200px"
    :modal-append-to-body="false"
  >
    <TableBox
      :has-header="false"
      :has-footer="true"
      header-border
      footer-border
      header-class="table-header"
      is-adapting-height
    >
      <div id="table-left">
        <el-table
          ref="tableLeft"
          v-loading="loading"
          class="hz-house-table"
          border
          row-key="otherMaterialsId"
          :data="tableData"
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
          <el-table-column fixed prop="materialsCode" label="编码" min-width="130" />
          <el-table-column fixed prop="materialsName" label="名称" min-width="100" />
          <el-table-column prop="brand" label="品牌" min-width="100" />
          <el-table-column prop="supplierName" label="供应商" min-width="100" />
          <el-table-column prop="goodsModel" label="规/型" min-width="100" />
          <el-table-column prop="goodsUnit" label="单位" min-width="100" />
          <el-table-column label="可调拨量" min-width="100">
            <template #default="scope">
              {{ toFixedTwo(scope.row.canAllocationNum) }}
            </template>
          </el-table-column>
          <el-table-column label="调拨数量" min-width="100" align="center">
            <template #default="scope">
              <el-input
                v-model="scope.row.allocationNum"
                v-interage="2"
                placeholder="请输入"
                @change="handleCalculateAmount(scope.row, scope.$index)"
              />
            </template>
          </el-table-column>
          <el-table-column label="单价" min-width="100" align="right">
            <template #default="scope">
              {{ toFixedTwo(scope.row.recPrice) }}
            </template>
          </el-table-column>
          <el-table-column label="金额" min-width="100" align="right">
            <template #default="scope">
              {{ toFixedTwo(scope.row.amount) }}
            </template>
          </el-table-column>
          <el-table-column prop="remark" label="备注" min-width="380" align="center">
            <template #default="scope">
              <el-input v-model="scope.row.remark" type="text" placeholder="请输入" maxlength="20" show-word-limit />
            </template>
          </el-table-column>
          <el-table-column prop="EEEEE" label="操作" min-width="80" align="center">
            <template #default="scope">
              <el-link type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
            </template>
          </el-table-column>
        </el-table>
        <div class="summary-wrap">
          <span>合计：</span>
          <span>{{ totalAmountSummary }}</span>
        </div>
      </div>
      <template #contentFooter>
        <div class="footer-content gray border">
          <div class="footer-item">调出方：</div>
          <div class="footer-item">工程监理：{{ baseData.outSupervisorName || '-' }}</div>
          <div class="footer-item">工程地址：{{ baseData.outAddress || '-' }}</div>
        </div>
        <div class="footer-content gray">
          <div class="footer-item">调入方：</div>
          <div class="footer-item">工程监理：{{ transferMaterialInfo.determineName || '-' }}</div>
          <div class="footer-item">工程地址：{{ transferMaterialInfo.inAddress || '-' }}</div>
        </div>
      </template>
    </TableBox>
    <template #footer>
      <footer class="plr32">
        <el-button type="success" @click="onAdd">添加</el-button>
        <div>
          <el-button type="default" @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </div>
      </footer>
    </template>
  </el-dialog>
</template>

<script lang="ts" setup>
import dict from '@/views/material/hooks/dict'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import { deepClone } from '@hz_org/utils'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'
import { getHexAuth } from '@/utils/material/utils'
import { ElMessageBox } from 'element-plus'

const {
  globalData: { dealId, dealCode, type },
  state: { transferMaterial, transferMaterialInfo, transferMaterialList, transferMaterialId },
  SetTransferMaterial,
  SetTransferMaterialInfo,
  SetTransferCheckedList,
  ClearTransferMaterial,
  SetTransferMaterialId,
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
  dealCode: {
    type: String,
    required: true,
  },
  calloutData: {
    type: Object,
    default: () => ({}),
  },
})

const emit = defineEmits(['submitAdd', 'continueAdd', 'cancel'])

const data = reactive({
  visible: true,
  tableData: [],
  tableIndex: 0,
  imageForm: {
    imageList: [],
  },
  baseData: {},
  dialogType: '',
  dialogData: {},
  currentCheckedInfo: {}, // 记录当前选择审核人时的table row 和 index, 用于反显审核人姓名、id
})
const { visible, tableData, tableIndex, imageForm, baseData, dialogType, dialogData, currentCheckedInfo } = toRefs(data)

const totalAmountSummary = computed(() => {
  const tableData = data.tableData
  const amount = tableData.reduce((prev, curr) => {
    prev += Number(curr.amount || 0)
    return prev
  }, 0)
  return Number(amount).toFixed(2)
})

const title = computed(() => {
  return props.type === 'add' ? '新增' : '修改'
})

function onCreated() {
  // 编辑操作时，重新请求数据。防止物料价格发生变化
  if (props.type === 'edit') getList()

  // 新增操作，将store数据转换成table数据
  if (props.type === 'add') packageTable()
}
onCreated()

async function getList() {
  const res = await api.transferUpdateDetailById({
    allocationId: transferMaterialId,
  })
  if (res.code === 200) {
    const data1 = res.data || {}
    data.baseData = data1
    data.tableData = data1.allocationDetailVOList || []

    // set Store
    const transferMaterialInfo = {
      inDealId: data1.inDealId, // 调入方合同id
      inDealType: data1.inDealType, // 调入方合同类型1限时 2闪卖
      inDealCode: data1.inDealCode, // 调入方合同code
      inAddress: data1.inAddress, // 调入方工程地址
      determineId: data1.determineId, // 调入方确认人id
      determineName: data1.determineName, // 调入方确认人name
    }
    SetTransferMaterial({ addType: data1.type })
    SetTransferMaterialInfo(transferMaterialInfo)
    SetTransferCheckedList(data.tableData)
  }
}

function packageTable() {
  const list = convertTableData()
  if (list.length > 0) {
    data.tableData = list
    data.baseData = props.calloutData
  }
}

async function onSubmit() {
  const flag = data.tableData.every((row, index) => {
    if (!row.allocationNum || row.allocationNum === '0') {
      errorMessage('请输入调拨数量!')
      return false
    }
    if (Number(row.allocationNum) > Number(row.canAllocationNum)) {
      errorMessage('调拨数量不能大于可调拨量!')
      data.tableData[index].allocationNum = 0
      return false
    }
    return true
  })
  if (!flag) {
    return
  }

  const params = {
    id: transferMaterialId || '', // 调拨单id
    inDealId: transferMaterialInfo.inDealId, // 调入方合同id
    inDealType: transferMaterialInfo.inDealType, // 调入方合同类型1限时 2闪卖
    inDealCode: transferMaterialInfo.inDealCode, // 调入方合同code
    inAddress: transferMaterialInfo.inAddress, // 调入方工程地址
    determineId: transferMaterialInfo.determineId, // 调入方确认人id
    determineName: transferMaterialInfo.determineName, // 调入方确认人name
    type: transferMaterial.addType,
    outDealId: data.baseData.outDealId, // 1主材 2轻辅
    outDealType: data.baseData.outDealType, //	调出方合同类型 1限时 2闪卖
    outDealCode: data.baseData.outDealCode, // 调出方合同code
    outAddress: data.baseData.outAddress, // 	调出方工程地址
    allocationAmount: totalAmountSummary.value,
    allocationDetailVOList: data.tableData,
  }

  const fetchFun = transferMaterialId ? api.transferMaterialUpdate : api.transferMaterialSave
  const res = await fetchFun(params)
  if (res.code === 200) {
    // 新增成功后将store置空
    ClearTransferMaterial()
    SetTransferCheckedList([])
    SetTransferMaterialInfo({})
    SetTransferMaterialId('') // 调拨单Id
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onAdd() {
  SetTransferCheckedList(data.tableData)
  emit('continueAdd')
}

function onDelete(index, row) {
  data.tableData.splice(index, 1)
}

function handleCalculateAmount(row, index) {
  if (!Number.isNaN(row.allocationNum) && !Number.isNaN(row.recPrice)) {
    data.tableData[index].amount = Number(row.allocationNum * row.recPrice).toFixed(2)
  }
}

function indexFormat(index) {
  return index + 1
}

function uploadChange(obj) {
  const imageUrl = data.imageForm.imageList.map((v) => v.url)
  const newImgList = [...imageUrl, ...obj.uris]
  data.imageForm.imageList = newImgList.map((v) => ({
    fullUrl: v.startsWith('http') ? v : `${obj.domainName}${v}`,
    url: `${v}`,
  }))
}

function deleteChange(index) {
  data.imageForm.imageList.splice(index, 1)
}

function convertTableToStore() {
  const baseData = data.baseData
  const transferMaterialInfo = {
    inDealId: baseData.inDealId, // 调入方合同id
    inDealType: baseData.inDealType, // 调入方合同类型1限时 2闪卖
    inDealCode: baseData.inDealCode, // 调入方合同code
    inAddress: baseData.inAddress, // 调入方工程地址
    determineId: baseData.determineId, // 调入方确认人id
    determineName: baseData.determineName, // 调入方确认人name
  }

  SetTransferMaterial({ addType: baseData.type })
  SetTransferMaterialInfo(transferMaterialInfo)
  SetTransferCheckedList(data.tableData)
}

function convertTableData() {
  return (deepClone(this.transferMaterialList) as any).forEach((v) => ({
    ...v,
    amount: Number((v.allocationNum || 0) * (v.recPrice || 0)).toFixed(2),
  }))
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
.image-box {
  padding: 10px;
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
  .table-box .footer {
    position: relative !important;
    height: 100% !important;
    display: inherit !important;
    // padding-top: 10px;
  }
}
</style>
