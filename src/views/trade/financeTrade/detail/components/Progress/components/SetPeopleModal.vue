<!--
 * @Author: bowen
 * @Date: 2023-02-10 16:02:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-28 10:43:22
 * @Description: 设置贷款金融专员
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/finance/detail/progress'
import { useInfoStore } from '@/views/trade/financeTrade/detail/store/useInfoStore'
import { useProgressStore } from '@/views/trade/financeTrade/detail/store/useProgressStore'

const infoStore = useInfoStore()
const progressStore = useProgressStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  dealId: '',
  version: 0,
  userId: null,
})

const handleSubmit = () => {
  const fnEnum = {
    2: api.setLoanOfficer,
  }
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      form.version = infoStore.primaryInfo.version || 0
      form.dealId = infoStore.primaryId

      await fnEnum[props.type](form)
      ElMessage.success('设置成功!')
      infoStore.getInfo()
      emits('close')
    }
  })
}
</script>

<template>
  <el-dialog :model-value="visible" :title="title" @close="emits('close')">
    <el-form
      ref="modalFormRef"
      :model="form"
      label-width="120px"
      label-suffix=":"
    >
      <el-form-item :label="title">
        <PeopleSearch
          placeholder="请选择"
          inputWidth="300px"
          @update:model-value="(e) => (form.userId = e[e.length - 1])"
        />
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
