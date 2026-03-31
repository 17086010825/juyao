<template>
  <div>
    <el-dialog v-model="visible" title="收料" width="1200px" :before-close="onClose">
      <main class="bill">
        <div class="weight-line" />
        <div class="line" />
        <div class="tableBox">
          <el-table :data="tableData" class="hz-house-table el-table" :max-height="500">
            <el-table-column type="index" width="50px" label="序号" />
            <el-table-column show-overflow-tooltip fixed prop="materialsCode" min-width="90px" label="编码" />
            <el-table-column show-overflow-tooltip prop="materialsName" min-width="90px" label="名称" />
            <el-table-column show-overflow-tooltip prop="brandName" min-width="90px" label="品牌" />
            <el-table-column show-overflow-tooltip prop="goodsModel" min-width="90px" label="规/型" />
            <el-table-column show-overflow-tooltip prop="goodsUnit" min-width="90px" label="单位" />
            <el-table-column prop="carryNum" min-width="90px" label="提料量">
              <template #default="{ row }">
                {{ row.carryNum }}
              </template>
            </el-table-column>
            <el-table-column prop="alreadyRecNum" min-width="90px" label="已收料量">
              <template #default="{ row }">
                {{ row.alreadyRecNum }}
              </template>
            </el-table-column>
            <el-table-column prop="thisRecNum" min-width="130px" label="本次收料量">
              <template #default="{ row }">
                <!--                v-interage-->
                <el-input v-model="row.thisRecNum" placeholder="请输入" />
              </template>
            </el-table-column>
            <el-table-column show-overflow-tooltip prop="remark" min-width="150px" label="备注">
              <template #default="{ row }">
                <el-input v-model="row.remark" />
              </template>
            </el-table-column>
            <el-table-column fixed="right" show-overflow-tooltip min-width="90px" label="操作">
              <template #default="scope">
                <el-link type="primary" @click="onDelete(scope)">删 除</el-link>
              </template>
            </el-table-column>
          </el-table>
          <TitleBar :show-block="false"><template #title>上传收料图片</template></TitleBar>
          <div class="hz-p-row20">
            <ImageUpload
              action="http://139.215.226.91:8084/upload/uploadAbbFile?module=material"
              :img-list="form.picList"
              @upload="($event) => (form.picList = $event)"
            />
            <!--            <FileUpload class="hz-w100p" :form="form" photo-name="picList" />-->
          </div>
        </div>
        <div class="line" />
      </main>
      <div class="dialog-footer">
        <el-button type="success" @click="onAdd">添 加</el-button>
        <div class="grow" />
        <el-button @click="onClose">取 消</el-button>
        <el-button v-loading="loading" type="primary" :disabled="loading" @click="onCommit">确 定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script lang="ts" setup>
import { deepClone } from '@hz_org/utils'

import { mainReceivingEditRec, mainReceivingSaveRec } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { isLoading as loading } from '@/utils/http'
import '@/views/material/styles/billCard.scss'
import '@/views/material/styles/chooseMaterialDialog.scss'
import { errorMessage, successMessage } from '@/utils/message'

const {
  globalData: { dealId, dealCode, type },
  state: {
    // eslint-disable-next-line camelcase
    mainReceiptMaterialCheck_Data,
    supplier,
  },
  // eslint-disable-next-line camelcase
  setMainReceiptMaterialCheck_Data,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    required: true,
  },
  suppliersEnum: {
    type: Array,
    required: true,
  },
  supplier: {
    type: [String, Number],
    default: '',
  },
  dialogType: {
    type: [String, Number],
    default: 0,
  },
})

const emit = defineEmits(['close', 'complete', 'add'])

const data = reactive({
  tableData: [],
  form: {
    picList: props.data?.details?.picList || [],
  },
})
const { tableData, form } = toRefs(data)
const visible = ref()
watchEffect(() => {
  visible.value = props.data.visible
})

function onCreated() {
  getList()
}
onCreated()

function getList() {
  // eslint-disable-next-line camelcase
  data.tableData = deepClone(mainReceiptMaterialCheck_Data.material) as any
  // eslint-disable-next-line camelcase
  data.form.picList = mainReceiptMaterialCheck_Data.pics || []
}

function onClose() {
  emit('close')
}

function onCommit() {
  let index = data.tableData.findIndex((e) => !e.remark)
  if (index !== -1) {
    return errorMessage(`请填写第${index + 1}行的备注`)
  }
  index = data.tableData.findIndex((e) => !e.thisRecNum || e.thisRecNum === '0')
  if (index !== -1) {
    return errorMessage(`第${index + 1}行的本次收料量不能为空`)
  }
  index = data.tableData.findIndex((e) => Number(e.thisRecNum) > Number(e.canRecNum))
  if (index !== -1) {
    return errorMessage(`第${index + 1}行的本次收料量不能大于可收量`)
  }
  if (!data.form.picList.length || data.form.picList.length > 30) {
    return errorMessage('收料图片至少上传一张,最多不能超过30张')
  }
  if (!data.tableData.length) {
    return errorMessage('请选择收料物料')
  }

  let request
  let data1 = {}
  if (props.dialogType === 0) {
    request = mainReceivingSaveRec
    data1 = {
      receivingDetailVOList: data.tableData,
      dealCode,
      dealId,
      dealType: type,
      supplierCode: props.supplier,
      supplierId: supplier.supplierId,
      imageUrl: data.form.picList.map((e) => e.fullUrl),
    }
  } else if (props.dialogType === 1) {
    request = mainReceivingEditRec
    const {
      budgetCode,
      budgetId,
      dealCode,
      code,
      dealId,
      dealType,
      supplierCode,
      // eslint-disable-next-line camelcase
    } = mainReceiptMaterialCheck_Data.updateInfo
    data1 = {
      dealCode,
      dealId,
      dealType,
      supplierCode,
      budgetCode,
      budgetId,
      code,
      imageUrl: data.form.picList.map((e) => e.fullUrl),
      receivingDetailVOList: data.tableData,
    }
  }
  // 判断是新增还是修改
  request(data1).then((res) => {
    if (res.code === 200) {
      successMessage('保存收料单成功')
      emit('complete')
    }
  })
}

function onDelete(scope) {
  data.tableData = data.tableData.filter((e) => e !== scope.row)
}

function onAdd() {
  setMainReceiptMaterialCheck_Data({
    key: 'material',
    value: data.tableData,
  })
  setMainReceiptMaterialCheck_Data({
    key: 'pics',
    value: data.form.picList,
  })
  emit('add')
}
</script>

<style scoped lang="scss">
:deep(.el-input-number) {
  .el-input-number__decrease,
  .el-input-number__increase {
    display: none !important;
  }
  .el-input__inner {
    padding: 0 10px !important;
  }
}
</style>
