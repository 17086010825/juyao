<!--
 * @Author: bowen
 * @Date: 2023-02-06 09:06:26
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-15 13:12:20
 * @Description: 修改付款方式
-->
<script setup lang="ts">
import { setPayMethod } from '@/api/trade/secondHand/detail'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
import { ElMessage } from 'element-plus'

const infoStore = useInfoStore()

defineProps({
  visible: Boolean,
  title: String,
  text: String,
})
const emits = defineEmits(['close'])

const rules = {
  payMethod: [{ required: true, message: '请选择付款方式', trigger: 'change' }],
}

const submitLoading = ref(false)

const modalFormRef = ref(null)

const form = ref({
  payMethod: null,
})

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const params = {
        id: infoStore.primaryInfo.id,
        version: infoStore.primaryInfo.version,
        payMethod: form.value.payMethod,
      }
      try {
        await setPayMethod(params)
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
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item prop="payMethod" label="付款方式:">
        <el-select v-model="form.payMethod" placeholder="请选择付款方式">
          <el-option
            v-for="item in infoStore.enumMap['pay_mode_second_deal']"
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
        <el-button type="primary" :loading="submitLoading" @click="handleSubmit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
