<!--
 * @Description: 轻辅预付款单-预付款
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-01-25 20:04:56
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-22 15:46:57
-->
<template>
  <el-dialog title="预付款" :model-value="visible" :before-close="onCancel" width="450px">
    <div v-loading="loading">
      <el-form ref="formRef" :model="form" label-width="100px">
        <el-form-item
          label="预付款金额"
          prop="prepayAmount"
          :rules="[{ required: true, message: '请输入预付款金额', trigger: 'blur' }]"
        >
          <!--            v-interage="2"-->
          <el-input v-model="form.prepayAmount" placeholder="请输入预付款金额" class="input-mix">
            <template #append>元</template>
          </el-input>
        </el-form-item>
        <el-form-item
          label="银行选择"
          prop="cardCode"
          :rules="[{ required: true, message: '请选择付款银行', trigger: 'change' }]"
        >
          <el-select v-model="form.cardCode" placeholder="请选择付款银行" filterable>
            <el-option v-for="item in bankList" :key="item.cardCode" :label="item.bankInfo" :value="item.cardCode" />
          </el-select>
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <div class="plr32">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" :loading="loading" @click="onSubmit">确定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import * as api from '@/api/renovation'
import { isLoading as loading } from '@/utils/http'
import { reactive, ref, watch } from 'vue'
import { successMessage } from '@/utils/message'

const props = defineProps({
  paymentId: {
    type: Number,
    required: true,
  },
})

const emit = defineEmits(['determine', 'cancel'])

const formRef = ref(null)

const data = reactive({
  visible: true,
  form: {
    id: props.paymentId,
    prepayAmount: '',
    cardCode: '',
    bankInfo: '',
  },
  bankList: [],
})
const { visible, bankList, form } = toRefs(data)

watch(
  () => data.form.cardCode,
  (val) => {
    if (val) {
      const findObj = data.bankList.find((v) => v.cardCode === val) || {}
      data.form.bankInfo = findObj.bankInfo
    }
  }
)

function onCreated() {
  getBankList()
}
onCreated()

async function getBankList() {
  // const res = await api.bankDeptListAll()
  // if (res.code === 200) {
  //   data.bankList = res.data || []
  // }
}

function onSubmit() {
  formRef.value.validate(async (valid) => {
    if (valid) {
      const res = await api.lightBeforePaymentPay(data.form)
      if (res.code === 200) {
        successMessage('操作成功!')
        emit('determine')
      }
    }
  })
}

function onCancel() {
  data.visible = false
  emit('cancel')
}
</script>
<style lang="scss" scoped>
.input-mix {
  width: 214px;
}
</style>
