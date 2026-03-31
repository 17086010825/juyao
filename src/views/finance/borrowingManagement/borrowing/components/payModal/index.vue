<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-26 13:34:13
 * @Description: 付款modal
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { capitalLoanPayment } from '@/api/borrow'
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
    required: true,
    default() {
      return ''
    },
  },
  data: {
    type: Object,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

// 按钮提交loading
const submitloading = ref(false)
// 筛选项loading
const selectLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive({
  cardCode: null,
})

const rules = reactive({
  cardCode: [{ required: true, message: '请选择付款账户', trigger: 'change' }],
})
const { bankCardInfo: bankList, getBankCardInfo: getBankList } = useBank()
const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitloading.value = true
      const cardCode = form.cardCode
      const bankItem = unref(bankList).find((item) => item.cardCode === cardCode)
      capitalLoanPayment({
        id: props.data.id,
        version: props.data.version,
        bankMsg: bankItem.bankMsg,
        cardCode: bankItem.cardCode,
      })
        .then((res) => {
          submitloading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '付款成功！',
            })
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitloading.value = false
        })
    }
  })
}

watch(
  () => props.visible,
  () => {
    if (props.visible) {
      console.log('')
    }
  }
)
getBankList()
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="付款" prop="cardCode">
        <el-select v-model="form.cardCode" filterable :loading="selectLoading">
          <el-option v-for="(item, index) in bankList" :key="index" :value="item.cardCode" :label="item.bankMsg" />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitloading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
