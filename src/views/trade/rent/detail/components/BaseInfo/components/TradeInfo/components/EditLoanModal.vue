<!--
 * @Author: bowen
 * @Date: 2023-02-06 09:06:26
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-03 15:22:49
 * @Description: 修改付款周期
-->
<script setup lang="ts">
import { setPayPeriod } from '@/api/trade/rent/detail'
import { useInfoStore } from '@/views/trade/rent/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'

const infoStore = useInfoStore()

defineProps({
  visible: Boolean,
  title: String,
  text: String,
})
const emits = defineEmits(['close'])

const rules = {
  payPeriod: [{ required: true, message: '请选择付款方式', trigger: 'change' }],
}

const submitLoading = ref(false)

const modalFormRef = ref(null)

const form = ref({
  payPeriod: null,
})

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const params = {
        id: infoStore.primaryInfo.id,
        version: infoStore.primaryInfo.version,
        payPeriod: form.value.payPeriod,
      }
      try {
        await setPayPeriod(params)
        ElMessage.success('修改成功')
        submitLoading.value = false
        emits('close')
      } catch (error) {
        submitLoading.value = false
      }
    }
  })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form
      ref="modalFormRef"
      :model="form"
      :rules="rules"
      label-width="120px"
    >
      <el-form-item prop="payPeriod" label="付款周期:">
        <el-select v-model="form.payPeriod" placeholder="请选择付款周期">
          <el-option
            v-for="item in infoStore.enumMap['DealLeasePayPeriodEnum']"
            :key="item.code"
            :value="item.code"
            :label="item.label"
          />
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit"
          >确 定</el-button
        >
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
