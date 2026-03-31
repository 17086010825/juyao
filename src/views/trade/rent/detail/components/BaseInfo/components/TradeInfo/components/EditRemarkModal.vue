<!--
 * @Author: bowen
 * @Date: 2023-02-03 16:43:23
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-03 13:37:46
 * @Description: 编辑备注
-->
<script setup lang="ts">
import { setRemarks } from '@/api/trade/rent/detail'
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
  remarks: [{ max: 1000, message: '请输入不多于1000个字符', trigger: 'blur' }],
}

const submitLoading = ref(false)

const modalFormRef = ref(null)

const form = ref({
  remarks: '',
})

const handleSubmit = () => {
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      const params = {
        id: infoStore.primaryInfo.id,
        version: infoStore.primaryInfo.version,
        remarks: form.value.remarks,
      }
      try {
        await setRemarks(params)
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
      <el-form-item prop="remarks" label="备注:">
        <el-input
          v-model="form.remarks"
          type="textarea"
          placeholder="请输入备注"
          show-word-limit
          maxlength="1000"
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
