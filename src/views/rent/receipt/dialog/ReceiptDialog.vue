<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 09:55:03
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 21:02:44
 * @FilePath: \juyao-platform\src\views\rent\receipt\dialog\ReceiptDialog.vue
 * @Description: 收款单-详情-付款
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { paymentUpdatePayment } from '@/api/shopRent'
import useEnum from '@/hook/useEnum'

const { initBankEnum, enumMap } = useEnum()
const props = defineProps({
  data: {
    type: Object,
    default: () => {
      return {}
    },
  },
})
const state = reactive({
  visible: true,
  submitLoading: false,
  form: {
    id: '',
    bank: '',
    accountBNumber: '',
  },
})
const emit = defineEmits(['onCancel', 'determine'])
const formRul = ref()
const onCancel = () => {
  emit('onCancel')
}

// 确定
const onSubmit = (formRul) => {
  formRul.validate(async (valid) => {
    if (valid) {
      const bankList = enumMap.value['BankEnum'] || []
      const findObj =
        bankList.find((v) => v.cardNum === state.form.accountBNumber) || {}
      const params = {
        ...state.form,
        bank: findObj.bankMsg,
        accountBNumber: findObj.cardNum,
      }
      console.log('params:', params)
      const res = await paymentUpdatePayment(props.data.id, params)
      if (res.code === 200) {
        ElMessage.success('操作成功!')
        emit('determine')
      }
    }
  })
}
watchEffect(() => {
  state.form.id = props.data.id
})

onMounted(() => {
  initBankEnum()
})
</script>
<template>
  <el-dialog
    v-model="state.visible"
    title="收款"
    width="500px"
    :before-close="onCancel"
  >
    <el-form ref="formRul" :model="state.form" label-width="100">
      <el-form-item
        label="银行选择"
        prop="accountBNumber"
        :rules="[{ required: true, message: '请选择银行', trigger: 'change' }]"
      >
        <el-select v-model="state.form.accountBNumber" filterable>
          <el-option
            v-for="item in enumMap['BankEnum']"
            :key="item.cardNum"
            :value="item.cardNum"
            :label="item.bankMsg"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button
        type="primary"
        :loading="state.submitLoading"
        @click="onSubmit(formRul)"
        >确定</el-button
      >
    </template>
  </el-dialog>
</template>
