<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-23 16:00:18
 * @Description: 支付modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { paymentSumbit } from '@/api/bond'
import useBank from '@/hook/useBank'

const props = defineProps({
  visible: {
    type: Boolean,
    required: true,
    default() {
      return false
    },
  },
  title: {
    type: String,
    default() {
      return ''
    },
  },
  type: {
    type: String,
    default() {
      return 'add'
    },
  },
  data: {
    type: Object,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const { bankInfoList, getBankInfoList } = useBank()
// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive({
  id: '',
  cardCode: '',
  payBankInfo: '',
  payCardInfo: '',
  bankInfo: '',
})

const submit = () => {
  submitLoading.value = true
  const cardCode = form.cardCode
  const bankItem = bankInfoList.find((item) => item.cardCode === cardCode)
  form.bankInfo = bankItem.bankInfo
  form.id = props.data.id
  paymentSumbit(form)
    .then((res) => {
      if (res.code === 200) {
        ElMessage({
          message: '支付成功！',
          type: 'success',
        })
        emits('after-modal-submit')
      }
    })
    .finally(() => {
      submitLoading.value = false
    })
}

getBankInfoList()
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" label-width="120px">
      <el-form-item label="付款银行">
        <el-select v-model="form.cardCode" clearable filterable class="w200" placeholder="请选择付款银行">
          <el-option v-for="(item, index) in bankInfoList" :key="index" :label="item.bankMsg" :value="item.cardCode" />
        </el-select>
      </el-form-item>
      <el-form-item label="收款银行信息">
        <el-input v-model="form.payBankInfo" placeholder="请输入收款银行信息" />
      </el-form-item>
      <el-form-item label="收款银行卡号">
        <el-input v-model="form.payCardInfo" placeholder="请输入收款银行卡号" />
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
