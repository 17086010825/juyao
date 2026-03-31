<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-31 14:24:12
 * @Description: 新增隐号
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { addHiddenNumber } from '@/api/backmanagement'

defineProps({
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
})

const emits = defineEmits(['close', 'after-modal-submit'])

const defaultParams = () => ({
  tel: '',
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  tel: [{ required: true, message: '请输入隐号号码', trigger: 'blur' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      addHiddenNumber(form).then((res) => {
        if (res.code === 200) {
          ElMessage.success({
            message: '提交成功！',
          })
          emits('after-modal-submit')
        } else {
          ElMessage.warning({
            message: '提交失败！',
          })
        }
      })
    }
  })
}
</script>

<template>
  <el-dialog
    :model-value="visible"
    :title="title"
    destroy-on-close
    @close="emits('close')"
    @open="Object.assign(form, defaultParams())"
  >
    <el-form ref="modalFormRef" :model="form" :rules="rules" label-width="125px">
      <el-form-item prop="tel" label="隐号号码">
        <el-input v-model="form.tel" placeholder="请输入隐号号码" />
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
