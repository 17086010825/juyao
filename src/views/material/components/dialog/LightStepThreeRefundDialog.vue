<!--
 * @Description: 轻辅退料单-新增 step3
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-27 11:17:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-09 10:24:18
-->
<template>
  <el-dialog
    title="退料"
    :model-value="visible"
    :before-close="onCancel"
    :close-on-press-escape="false"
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
            <el-table-column fixed prop="receivingCode" label="收料单号" min-width="140" class-name="vertical-middle" />
            <el-table-column fixed prop="descriptionCode" label="编码" min-width="130" />
            <el-table-column fixed prop="descriptionName" label="名称" min-width="100" />
            <el-table-column prop="brand" label="品牌" min-width="100" />
            <el-table-column prop="supplierName" label="供应商" min-width="100" />
            <el-table-column prop="specification" label="规/型" min-width="100" />
            <el-table-column prop="unit" label="单位" min-width="100" />
            <el-table-column label="可退料量" min-width="100">
              <template #default="scope">
                {{ toFixedTwo(scope.row.receivNum) }}
              </template>
            </el-table-column>
            <el-table-column label="退料量" min-width="100" align="center">
              <template #default="scope">
                <el-input
                  v-model="scope.row.thisReturnNum"
                  v-interage="2"
                  placeholder="请输入"
                  @change="handleCalculateAmount(scope.row, scope.$index)"
                />
              </template>
            </el-table-column>
            <el-table-column label="单价" min-width="100" align="right">
              <template #default="scope">
                {{ toFixedTwo(scope.row.price) }}
              </template>
            </el-table-column>
            <el-table-column label="金额" min-width="100" align="right">
              <template #default="scope">
                {{ toFixedTwo(scope.row.amount) }}
              </template>
            </el-table-column>
            <el-table-column prop="remarks" label="备注" min-width="380" align="center">
              <template #default="scope">
                <el-input v-model="scope.row.remarks" type="text" placeholder="请输入" maxlength="20" show-word-limit />
              </template>
            </el-table-column>
            <el-table-column prop="EEEEE" label="操作" min-width="80" align="center">
              <template #default="scope">
                <el-link type="primary" @click="onDelete(scope.$index, scope.row)">删除</el-link>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #footer>
        <div>
          <TitleBar :top-border="false" :bottom-border="false">
            <template #title>
              <div class="bar-title-left">
                <span class="hz-mr16">退料图片</span>
              </div>
            </template>
          </TitleBar>
          <div class="image-box">
            <ImageUpload
              action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
              :img-list="imageForm.imageList"
              :max="15"
              @upload="($event) => (imageForm.imageList = $event)"
            />
            <!--          <FileUploadNew-->
            <!--            folder-name="material"-->
            <!--            up-load-fun-->
            <!--            del-flag-->
            <!--            :form="imageForm"-->
            <!--            :photo-name="'imageList'"-->
            <!--            :cover="false"-->
            <!--            :max-num="15"-->
            <!--            @uploadImgFun="uploadChange"-->
            <!--            @delUploadImg="deleteChange"-->
            <!--          />-->
          </div>
        </div>
      </template>
    </Bill2>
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

<script setup lang="ts">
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
  state: { lightRefundBudget },
  SetLightRefundBudgetObj,
  ClearLightRefundBudget,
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
  supplierId: {
    type: [String, Number],
    required: true,
  },
  otherCode: {
    type: String,
    default: '',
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

function onCreated() {
  // 编辑操作时，重新请求数据。防止物料价格发生变化
  if (props.type === 'edit') getList()

  // 新增操作，将store数据转换成table数据
  if (props.type === 'add') packageTable()
}
onCreated()

async function getList() {
  const params = {
    clickType: 2,
    dealCode: props.dealCode,
    otherCode: props.otherCode,
    type: props.dealType,
  }
  const res = await api.lightRefundChangeStatus(params)
  if (res.code === 200) {
    const queryData = res.data || []
    data.baseData = queryData
    data.tableData = queryData.otherRetreatDetailVos || []
    data.imageForm.imageList = (queryData.imageUrl || []).map((v) => ({
      fullUrl: v,
      url: v,
    }))
  }
}

function packageTable() {
  const list = convertTableData()
  if (list.length > 0) {
    data.tableData = list
  }
}

async function onSubmit() {
  const flag = data.tableData.every((e) => {
    if (!e.thisReturnNum) {
      errorMessage('退料量必须大于0')
      return false
    }
    console.log(e.receivNum, e.thisReturnNum)
    if (e.receivNum < e.thisReturnNum) {
      e.thisReturnNum = 0
      errorMessage('退料量不能大于可退料量')
      return false
    }
    return true
  })
  if (!flag) {
    return
  }
  if (!data.imageForm.imageList.length) {
    return errorMessage('请上传至少一张图片')
  }
  if (!data.tableData.length) {
    return errorMessage('请选择物料')
  }
  const totalAmount = data.tableData.reduce((prev, curr) => {
    prev += Number(curr.amount)
    return prev
  }, 0)
  const params = {
    type: props.dealType,
    dealCode: props.dealCode,
    supplierId: props.supplierId,
    otherCode: props.otherCode || '', // 单据编号
    totalAmount,
    imageUrl: data.imageForm.imageList.map((v) => v.fullUrl),
    decOtherRetreatDetailList: data.tableData,
  }

  console.log('params::::', params)
  const res = await api.lightRefundBudgetSave(params)
  if (res.code === 200) {
    // 新增成功后将store置空
    ClearLightRefundBudget()
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onAdd() {
  const storeObj = convertTableToStore()
  SetLightRefundBudgetObj(storeObj)
  emit('continueAdd')
}

function onDelete(index, row) {
  data.tableData.splice(index, 1)
}

function handleCalculateAmount(row, index) {
  if (!Number.isNaN(row.thisReturnNum) && !Number.isNaN(row.price)) {
    if (+row.thisReturnNum > +row.receivNum) {
      return
    }
    data.tableData[index].amount = Number(row.thisReturnNum * row.price).toFixed(2)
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
  const otherCodeList = [...new Set(data.tableData.map((v) => v.receivingCode))]
  const storeObj = {}

  const tableData = data.tableData
  otherCodeList.forEach((rec) => {
    storeObj[`${rec}`] = tableData.filter((v) => v.receivingCode === rec)
  })
  if (data.imageForm) {
    storeObj.imageList = data.imageForm.imageList || []
  }
  return storeObj
}

function convertTableData() {
  const lightObj = deepClone(lightRefundBudget)
  data.imageForm.imageList = lightObj['imageList'] || []
  return Object.keys(lightObj)
    .filter((v) => v !== 'imageList')
    .flatMap((v) => lightObj[v])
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
    padding-top: 10px;
  }
}
</style>
