<!--
 * @Author: bowen
 * @Date: 2023-02-06 10:32:33
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-17 14:58:11
 * @Description: 设置甲乙方经纪人
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import * as api from '@/api/trade/secondHand/detail/index'
import { useInfoStore } from '@/views/trade/secondHandHouseTrade/detail/store/useInfoStore'
const infoStore = useInfoStore()
const props = defineProps({
  visible: Boolean,
  title: String,
  type: String,
})
const emits = defineEmits(['close', 'refresh'])

const modalFormRef = ref(null)
const submitLoading = ref(false)
const form = reactive({
  brokerId: '',
  version: '',
  id: '',
})

const fnEnum = {
  A: api.setPartyA,
  B: api.setPartyB,
}

const handleSubmit = () => {
  const params = { ...form }
  params.version = infoStore.primaryInfo.version
  params.id = infoStore.primaryInfo.id
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      submitLoading.value = true
      await fnEnum[props.type](params)
      ElMessage.success('保存成功!')
      emits('close')
      try {
      } catch (error) {
      } finally {
        submitLoading.value = false
      }
    }
  })
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="'设置' + title"
    destroy-on-close
    @close="
      () => {
        emits('close')
        emits('refresh')
      }
    "
  >
    <el-form ref="modalFormRef" :model="form">
      <el-form-item
        :label="'设置' + title + ':'"
        prop="brokerId"
        :rules="[
          {
            required: true,
            message: '请选择' + title,
            trigger: 'change',
          },
        ]"
      >
        <PeopleSearch
          :placeholder="'请选择' + title"
          inputWidth="300px"
          @update:modelValue="
            (v) => {
              form.brokerId = v[v.length - 1]
            }
          "
        />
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
