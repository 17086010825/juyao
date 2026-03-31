<!--
 * @Description: 主材退料单-新增 step3
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-24 15:34:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2022-02-07 16:29:01
-->
<template>
  <el-dialog
    v-model="visible"
    title="退料"
    :before-close="onCancel"
    :close-on-press-escape="false"
    top="10vh"
    width="1200px"
    :modal-append-to-body="false"
  >
    <!-- :height="500" -->
    <TableBox
      :has-header="false"
      :has-footer="true"
      header-border
      footer-border
      header-class="table-header"
      is-adapting-height
    >
      <div id="table-left">
        <el-table ref="tableLeft" v-loading="loading" class="hz-house-table" border row-key="uuid" :data="tableData">
          <!-- :max-height="500" -->
          <el-table-column
            fixed
            type="index"
            :index="indexFormat"
            width="50"
            class-name="vertical-middle"
            label="序号"
            align="center"
          />
          <el-table-column fixed prop="recCode" label="收料单号" min-width="140" class-name="vertical-middle" />
          <el-table-column fixed prop="materialsCode" label="编码" min-width="130" />
          <el-table-column fixed prop="materialsName" label="名称" min-width="100" />
          <el-table-column prop="brand" label="品牌" min-width="100" />
          <el-table-column prop="supplierName" label="供应商" min-width="100" />
          <el-table-column prop="goodsModel" label="规/型" min-width="100" />
          <el-table-column prop="goodsUnit" label="单位" min-width="100" />
          <el-table-column label="可退料量" min-width="100">
            <template #default="scope">
              {{ toFixedTwo(scope.row.canReturnNum) }}
            </template>
          </el-table-column>
          <el-table-column label="退料量" min-width="100" align="center">
            <template #default="scope">
              <el-input
                v-model="scope.row.returnNum"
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
              {{ toFixedTwo(scope.row.returnMoney) }}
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
      </div>
      <template #footerLeft>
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
            :max="30"
            @upload="($event) => (imageForm.imageList = $event)"
          />
          <!--          <FileUploadNew-->
          <!--            folder-name="material"-->
          <!--            up-load-fun-->
          <!--            del-flag-->
          <!--            :form="imageForm"-->
          <!--            :photo-name="'imageList'"-->
          <!--            :cover="false"-->
          <!--            :max-num="30"-->
          <!--            @uploadImgFun="uploadChange"-->
          <!--            @delUploadImg="deleteChange"-->
          <!--          />-->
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
import { deepClone } from '@hz_org/utils'
import { isLoading as loading } from '@/utils/http'

import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { errorMessage, successMessage } from '@/utils/message'

const {
  state: { mainRefundBudget },
  SetMainRefundBudgetObj,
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
  supplierCode: {
    type: String,
    required: true,
  },
  budgetId: {
    type: [String, Number],
    required: true,
  },
  returnId: {
    type: [String, Number],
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
  const params = { returnId: props.returnId }
  const res = await api.mainRefundUpdateBudget(params)

  if (res.code === 200) {
    const queryData = res.data || []
    data.baseData = queryData
    data.tableData = queryData.returnDetailVOList || []
    data.imageForm.imageList = (queryData.returnImgUrls || []).map((v) => ({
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
  const flag = data.tableData.every((e, index) => {
    if (!e.returnNum) {
      errorMessage('退料量不能小于0!')
      return false
    }
    if (e.returnNum > +e.canReturnNum) {
      data.tableData[index].returnNum = 0
      errorMessage('退料量不能大于可退料量!')
      return false
    }
    return true
  })
  if (!flag) {
    return
  }
  if (!data.imageForm.imageList.length) {
    errorMessage('请上传至少一张退料图片!')
    return
  }

  const params = {
    id: props.returnId || '',
    dealId: props.dealId,
    dealType: props.dealType,
    dealCode: props.dealCode,
    supplierCode: props.supplierCode,
    budgetId: props.budgetId,
    returnImgUrls: data.imageForm.imageList.map((v) => v.fullUrl),
    returnDetailVOList: data.tableData,
  }
  // 存在退料单id, 为修改操作.反之为新增操作
  const fetchFun = props.returnId ? api.mainRefundBudgetUpdate : api.mainRefundBudgetSave
  const res = await fetchFun(params)
  if (res.code === 200) {
    // 新增成功后将store置空
    SetMainRefundBudgetObj({})
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onAdd() {
  const storeObj = convertTableToStore()
  SetMainRefundBudgetObj(storeObj)
  emit('continueAdd')
}

function onDelete(index, row) {
  data.tableData.splice(index, 1)
}

function handleCalculateAmount(row, index) {
  if (!Number.isNaN(row.returnNum) && !Number.isNaN(row.recPrice)) {
    data.tableData[index].returnMoney = Number(row.returnNum * row.recPrice).toFixed(2)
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
  const recCodeList = [...new Set(data.tableData.map((v) => v.recCode))]
  const storeObj: any = {}

  const tableData = data.tableData
  recCodeList.forEach((rec) => {
    storeObj[`${rec}`] = tableData.filter((v) => v.recCode === rec)
  })
  if (data.imageForm) {
    storeObj.imageList = data.imageForm.imageList || []
  }
  return storeObj
}

function convertTableData() {
  const mainObj = deepClone(mainRefundBudget)
  data.imageForm.imageList = mainObj['imageList'] || []
  return Object.keys(mainObj)
    .filter((v) => v !== 'imageList')
    .flatMap((v) => mainObj[v])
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
