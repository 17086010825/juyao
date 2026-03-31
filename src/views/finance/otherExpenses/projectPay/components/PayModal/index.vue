<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-09 16:51:04
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { otherPayment } from '@/api/cost'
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
const submitLoading = ref(false)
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
const { bankCardInfo: bankInfoList, getBankCardInfo: getBankInfoList } = useBank()
const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const cardCode = form.cardCode
      const bankItem = unref(bankInfoList).find((item) => item.cardCode === cardCode)
      const params = {
        id: props.data.id,
        bankMsg: bankItem.bankMsg,
        version: props.data.version,
        cardCode,
        paymentStatus: 2,
      }
      otherPayment(params)
        .then((res) => {
          submitLoading.value = false
          if (res.code === 200) {
            ElMessage({
              type: 'success',
              message: '付款成功！',
            })
            emits('after-modal-submit')
          }
        })
        .catch(() => {
          submitLoading.value = false
        })
    }
  })
}

watch(
  () => props.visible,
  () => {
    if (props.visible) {
      getBankInfoList()
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="80px">
      <el-form-item label="银行名称" prop="cardCode">
        <el-select v-model="form.cardCode" filterable :loading="selectLoading">
          <el-option v-for="(item, index) in bankInfoList" :key="index" :value="item.cardCode" :label="item.bankInfo" />
        </el-select>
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
