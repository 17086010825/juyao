<!--
 * @Description: 收款单
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-06 14:16:18
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-06 14:15:02
-->
<script setup lang="ts">
import { errorMessage, successMessage } from '@/utils/message'
import { saveList, saveSealReturn } from '@/api/dataDocking'
import useBank from '@/hook/useBank'
import useEnum from '@/hook/useEnum'
const { bankCardInfo, getBankCardInfo } = useBank()
const { initEnum, enumMap } = useEnum()
const props = defineProps({
  dialogType: {
    type: String as PropType<'new' | 'edit'>,
    default: 'new',
  },
  row: {
    type: Object,
    default() {
      return {}
    },
  },
})
const emits = defineEmits(['close', 'complete'])
const formRef = ref()
const formData = reactive({
  bankInfo: '',
  cardCode: '',
  checkReturn: '',
  checkStatus: '',
  checkStatusName: '',
  collectionMode: '',
  collectionModeName: '',
  houseCode: '',
  remark: '',
  sealAmount: '',
  sealCode: '',
  sealDate: '',
  sealDept: '',
  sealUserName: '',
  checkDeptList: [],
  sealWater: '',
})

const rules = {}

function onClose() {
  emits('close')
}

function onComplete() {
  unref(formRef).validate((flag) => {
    if (!flag) return errorMessage('请检查必填项')
    if (props.dialogType === 'new') {
      onSave()
    }
    if (props.dialogType === 'edit') {
      onEdit()
    }
  })
}

async function onSave() {
  saveSealReturn(formData)
  successMessage('保存成功')
  emits('complete')
}

async function onEdit() {
  saveList(formData)
  successMessage('更新成功')
  emits('complete')
}

const handleBankChange = (cardCode) => {
  const findObj = bankCardInfo.value?.find((v) => v.cardCode === cardCode) || {}
  formData.bankInfo = findObj.bankMsg
}

function init() {
  if (props.dialogType === 'edit') {
    Object.assign(formData, props.row)
  }
}

getBankCardInfo()
initEnum()
init()
</script>
<template>
  <div>
    <el-dialog width="800" title="收款单" :model-value="true" :before-close="onClose">
      <el-form ref="formRef" label-width="100px" :model="formData" :rules="rules">
        <el-row>
          <!-- 银行信息 -->
          <el-col :span="12">
            <el-form-item label="银行信息:">
              <el-select v-model="formData.cardCode" placeholder="请选择" filterable @change="handleBankChange">
                <el-option
                  v-for="(item, index) in bankCardInfo"
                  :key="index"
                  :label="item.bankMsg"
                  :value="item.cardCode"
                />
              </el-select>
            </el-form-item>
          </el-col>

          <!-- 收款方式 -->
          <el-col :span="12">
            <el-form-item label="收款方式:">
              <el-select v-model="formData.collectionMode" placeholder="请选择" class="w200">
                <el-option
                  v-for="item in enumMap['PaymentTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 封盘金额 -->
          <el-col :span="12">
            <el-form-item label="封盘金额(元):" prop="sealAmount">
              <el-input v-model="formData.sealAmount" v-number="2" class="w200" min="1" />
            </el-form-item>
          </el-col>
          <el-col :span="12">
            <el-form-item label="流水号:" prop="sealWater">
              <el-input v-model="formData.sealWater" class="w200" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-form-item label="备注">
          <el-input v-model="formData.remark" rows="4" type="textarea" resize />
        </el-form-item>
      </el-form>
      <footer class="footer flex justify-end">
        <el-button type="" @click="onClose">取 消</el-button>
        <el-button type="primary" @click="onComplete">确 定</el-button>
      </footer>
    </el-dialog>
  </div>
</template>

<style scoped></style>
