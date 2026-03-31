<!--
 * @Description: 入库单付款
 * @Version: 1.0
 * @Autor: zengxianghui
 * @Date: 2021-11-07 14:51:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2021-11-07 16:51:54
-->
<template>
  <el-dialog v-model="visible" :title="title" width="500px" :before-close="onCancel">
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px" inline>
      <el-form-item label="收款人姓名" prop="payBackName">
        <el-input v-model="form.payBackName" />
      </el-form-item>
      <el-form-item label="银行信息:" prop="cardCode">
        <template #default>
          <el-select v-model="form.cardCode" placeholder="请选择" filterable style="width: 300px">
            <el-option v-for="item in bankOptions" :key="item.cardCode" :label="item.bankMsg" :value="item.cardCode" />
          </el-select>
        </template>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="px-32px">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/inAndOutManagement'

import { successMessage } from '@/utils/message'
import { bankListDataGet } from '@/api/dataDocking'
import { bankDeptListAll } from '@/api/financial'
const getBankListDate = () => ({})

const props = defineProps({
  type: {
    type: String,
    required: true,
  },
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref()

const data = reactive({
  visible: true,
  form: {
    cardCode: '',
    payBackName: '',
  },
  rules: {
    cardCode: [{ required: true, message: '请选择银行信息', trigger: 'change' }],
    payBackName: [{ required: true, message: '请输入收款人姓名', trigger: 'change' }],
  },
  bankOptions: [],
})
const { visible, form, rules, bankOptions } = toRefs(data)
const title = computed(() => {
  let title = ''
  switch (props.type) {
    case 'input-pay':
      title = '入库付款单'
      break
    case 'out-collect':
      title = '出库收款单'
      break
  }
  return title
})

function onCreated() {
  getBankList()
}
onCreated()

async function getBankList() {
  bankDeptListAll().then((res) => {
    data.bankOptions = res.data || []
  })
}

function onSubmit() {
  formRef.value.validate((valid) => {
    if (valid) {
      const { cardCode, payBackName } = data.form
      const filterBankArr = data.bankOptions.find((v) => v.cardCode === data.form.cardCode)
      const bankMsg = (filterBankArr || {}).bankMsg
      const params = {
        id: props.data.id,
        cardCode,
        bankMsg,
        version: props.data.version,
        payBackName,
      }

      // 入库付款单
      if (props.type === 'input-pay') submitInptPay(params)

      // 出库收款单
      if (props.type === 'out-collect') submitOutCollect(params)
    }
  })
}

function submitInptPay(params) {
  api.inventoryInPay(params).then((res) => {
    successMessage('操作成功!')
    emit('determine')
  })
}

function submitOutCollect(params) {
  api.inventoryOutCollect(params).then((res) => {
    successMessage('操作成功!')
    emit('determine')
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
:deep() .el-input-group__prepend {
  width: 20px;
}
</style>
