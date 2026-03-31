<!--
 * @Description: 轻辅收料单-新增 step2
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-26 09:15:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 17:51:48
-->
<template>
  <el-dialog
    title="收料"
    :v-model="visible"
    :before-close="onCancel"
    :close-on-press-escape="false"
    top="10vh"
    width="1200px"
    :modal-append-to-body="false"
  >
    <Bill2>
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
            <el-table-column fixed prop="descriptionCode" label="编码" min-width="130" />
            <el-table-column fixed prop="descriptionName" label="名称" min-width="100" />
            <el-table-column prop="brand" label="品牌" min-width="100" />
            <el-table-column prop="specification" label="规/型" min-width="100" />
            <el-table-column prop="unit" label="单位" min-width="100" />
            <el-table-column label="提料量" min-width="100">
              <template #default="scope">
                {{ toFixedTwo(scope.row.applyOtherNum) }}
              </template>
            </el-table-column>
            <el-table-column label="已收料量" min-width="100">
              <template #default="scope">
                {{ toFixedTwo(scope.row.receivNum) }}
              </template>
            </el-table-column>
            <el-table-column label="可用量" min-width="100">
              <template #default="scope">
                {{ toFixedTwo(scope.row.availableOtherNum) }}
              </template>
            </el-table-column>
            <el-table-column label="本次收料量" min-width="100" align="center">
              <template #default="scope">
                <!--                v-interage="2"-->
                <el-input
                  v-model="scope.row.thisReceivNum"
                  placeholder="请输入"
                  @change="handleValidateAmount(scope.row, scope.$index)"
                />
              </template>
            </el-table-column>
            <el-table-column prop="remarks" label="备注" min-width="380" align="center">
              <template #default="scope">
                <el-input v-model="scope.row.remarks" type="text" placeholder="请输入" maxlength="20" show-word-limit />
              </template>
            </el-table-column>
            <el-table-column prop="EEEEE" label="操作" min-width="80" align="right" fixed="right">
              <template #default="scope">
                <el-link type="primary" @click="onDelete(scope.$index)">删除</el-link>
              </template>
            </el-table-column>
          </el-table>
        </div>
      </template>
      <template #footer>
        <TitleBar :top-border="false" :bottom-border="false">
          <template #title>
            <div class="bar-title-left">
              <span class="hz-mr16">上传收料图片</span>
            </div>
          </template>
        </TitleBar>
        <div class="image-box">
          <ImageUpload
            action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
            :img-list="imageForm.imageList"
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
      </template>
    </Bill2>
    <template #footer>
      <footer class="plr32">
        <el-button type="successMessage" @click="onAdd">添加</el-button>
        <div>
          <el-button type="default" @click="onCancel">取消</el-button>
          <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
        </div>
      </footer>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import { ElMessageBox } from 'element-plus'
import { errorMessage, successMessage } from '../../../../utils/message'
import dict from '@/views/material/hooks/dict'
import { showBtnHandler } from '@/views/material/hooks'
import { deepClone } from '@hz_org/utils'
import * as api from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { toFixedTwo } from '@/utils/utils'
import { isLoading as loading } from '@/utils/http'

const {
  globalData: { dealId, dealCode, type },
  state: { lightReceipt },
  ClearLightReceipt,
  SetLightReceiptObj,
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
    buttontype: 2,
    type,
    dealCode,
    otherCode,
  }
  console.log('params:', params)
  const res = await api.lightReceiptSupplierOperate(params)

  if (res.code === 200) {
    const resData = res.data || []
    data.baseData = resData
    data.tableData = resData.dorsvoList || []
    data.imageForm.imageList = (resData.imageUrl || []).map((v) => ({
      fullUrl: v,
      url: v,
    }))
  }
}

async function onSubmit() {
  const flag = data.tableData.every((ele, index) => {
    if (!ele.thisReceivNum) {
      errorMessage(`第${index + 1}行的本次收料量必须大于0`)
      return false
    }
    if (!ele.availableOtherNum) {
      errorMessage(`第${index + 1}行的可用量必须大于0`)
      return false
    }

    if (!Number.isNaN(ele.thisReceivNum) && !Number.isNaN(ele.availableOtherNum)) {
      if (+ele.thisReceivNum > +ele.availableOtherNum) {
        errorMessage(`第${index + 1}行收料量不能大于可用量!`)
        return false
      }
    }
    return true
  })
  if (!flag) return
  if (!data.tableData.length) {
    return errorMessage('收料单不能为空')
  }
  if (!data.imageForm.imageList.length) {
    return errorMessage('请上传至少一张收料图片!')
  }

  const params = {
    otherCode: props.otherCode,
    type,
    dealCode,
    decorationOtherReceivVo: {
      imageUrl: data.imageForm.imageList.map((v) => v.fullUrl),
      dorsvoList: data.tableData,
    },
  }

  const res = await api.lightReceiptSave(params)
  if (res.code === 200) {
    // 新增成功后将store置空
    ClearLightReceipt()
    successMessage('操作成功!')
    emit('submitAdd')
  }
}

function onAdd() {
  const storeObj = convertTableToStore()
  SetLightReceiptObj(storeObj)
  emit('continueAdd')
}

function onDelete(index) {
  data.tableData.splice(index, 1)
}

function packageTable() {
  const list = convertTableData()
  if (list.length > 0) {
    data.tableData = list
  }
}

function handleValidateAmount(row, index) {
  if (!Number.isNaN(row.thisReceivNum) && !Number.isNaN(row.availableOtherNum)) {
    if (+row.thisReceivNum > +row.availableOtherNum) {
      data.tableData[index].thisReceivNum = row.availableOtherNum
      return
    }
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
  return {
    material: data.tableData,
    imageList: data.imageForm.imageList || [],
  }
}

function convertTableData() {
  const lightObj = deepClone(lightReceipt)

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
  .table-box {
    box-shadow: none !important;
  }
}
</style>
