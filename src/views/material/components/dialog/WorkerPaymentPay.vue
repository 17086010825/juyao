<template>
  <el-dialog v-model="$props.data.visible" title="付款" :before-close="onClose" width="400px">
    <el-form ref="formRef" :model="form" :rules="rules">
      <el-form-item label="银行选择:" prop="value">
        <el-select v-model="form.value" class="hz-w100p">
          <el-option v-for="item in list" :key="item.cardCode" :label="item.bankInfo" :value="item.cardCode" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="plr32">
        <el-button @click="onClose">取消</el-button>
        <el-button type="primary" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { decorationOtherManpowerPaymentPaid } from '@/api/renovation'
import useMaterialStore from '@/views/material/store'
import { successMessage } from '@/utils/message'
const bankDeptListAll = () => ({})
const {
  globalData: { dealId, dealCode, type },
  state: storeState,
} = useMaterialStore()

const props = defineProps({
  data: {
    type: Object,
    requireD: true,
  },
})

const emit = defineEmits(['close', 'complete'])

const formRef = ref()

const data = reactive({
  form: {
    value: '',
  },
  delay: false,
  value: '',
  rules: {
    value: { trigger: 'blur', message: '请选择银行', required: true },
  },
  list: [],
})
const { form, value, rules, list, delay } = toRefs(data)
function onCreated() {
  data.delay = false
  bankDeptListAll().then((res) => {
    if (res.code === 200) {
      data.list = res.data
    }
  })
}
onCreated()

function onClose() {
  emit('close')
}

function onSubmit() {
  formRef.value.validate((flag) => {
    if (flag) {
      const bank = data.list.find((e) => e.cardCode === data.form.value)
      decorationOtherManpowerPaymentPaid({
        bankInfo: bank.bankInfo,
        cardCode: bank.cardCode,
        id: props.data.details.id,
      }).then((res) => {
        if (res.code === 200) {
          successMessage('付款成功')
          emit('complete', data.value)
        }
      })
    }
  })
}
</script>
