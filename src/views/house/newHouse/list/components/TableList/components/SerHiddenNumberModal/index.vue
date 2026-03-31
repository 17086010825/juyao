<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-27 11:20:10
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { setHiddenNumber } from '@/api/house/newHouse/list'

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
    type: Object as PropType<any>,
    required: true,
    default() {
      return {}
    },
  },
})

const emits = defineEmits(['close', 'after-modal-submit'])

const radio = ref(null)

// 按钮提交loading
const submitLoading = ref(false)

const submit = async () => {
  submitLoading.value = true
  await setHiddenNumber({ ...props.data, flagHidden: radio.value })
  ElMessage.success({
    message: '设置成功！',
  })
  submitLoading.value = false
  emits('after-modal-submit')
}

watch(
  () => props.data,
  (data) => {
    radio.value = data.flagHiddenSign
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close width="400px" @close="emits('close')">
    <el-radio-group v-model="radio">
      <el-radio :label="1">是</el-radio>
      <el-radio :label="0">否</el-radio>
    </el-radio-group>
    <template #footer>
      <div class="dialog-footer">
        <el-button @click="emits('close')">取 消</el-button>
        <el-button type="primary" :loading="submitLoading" @click="submit">确 定</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<style lang="scss" scoped></style>
