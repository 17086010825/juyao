<!--
 * @Author: bowen
 * @Date: 2023-02-06 08:51:27
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-03 14:42:33
 * @Description: 修改金额
-->
<script setup lang="ts">
import { setAmount } from '@/api/trade/rent/detail'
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
  leaseAmount: [
    {
      required: true,
      message: '请输入成交金额',
      trigger: 'blur',
    },
  ],
}

const submitLoading = ref(false)

const modalFormRef = ref(null)

const form = ref({
  leaseAmount: '',
})

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const params = {
        id: infoStore.primaryInfo.id,
        version: infoStore.primaryInfo.version,
        leaseAmount: form.value.leaseAmount,
      }
      try {
        await setAmount(params)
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
    <el-form ref="modalFormRef" :model="form" :rules="rules">
      <el-form-item label="成交金额:" prop="leaseAmount">
        <el-input
          v-model="form.leaseAmount"
          v-number="2"
          placeholder="请输入成交金额"
        >
          <template #append> 万元 </template>
        </el-input>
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
