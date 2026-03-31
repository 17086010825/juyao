<!--
 * @Author: bowen
 * @Date: 2022-11-04 14:34:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-27 09:25:13
 * @Description: 驳回
-->
<script setup lang="ts">
import { ElMessageBox } from 'element-plus'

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
})

const emits = defineEmits(['close', 'after-modal-submit', 'reject'])

const defaultParams = () => ({
  // id: null,
  // version: null,
  content: null,
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  content: [{ required: true, message: '请输入驳回原因', trigger: 'blur' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      emits('reject', form)
      // ElMessageBox.confirm('确定驳回此项?', '提示', {
      //   confirmButtonText: '确定',
      //   cancelButtonText: '取消',
      //   type: 'warning',
      // })
      //   .then(() => {
      //     submitLoading.value = true
      //     emits('reject', form)
      //     submitLoading.value = false
      //   })
      //   .catch(() => {
      //     submitLoading.value = false
      //   })
    }
  })
}

// modal被打开时执行
watch(
  () => props.visible,
  () => {
    if (!props.visible) {
      Object.assign(form, defaultParams())
    }
  }
)
</script>

<template>
  <el-dialog :model-value="visible" :title="title" destroy-on-close @close="emits('close')">
    <el-form ref="modalFormRef" :model="form" :rules="rules">
      <el-form-item prop="content" label="驳回原因">
        <el-input
          v-model="form.content"
          type="textarea"
          :autosize="{ minRows: 2, maxRows: 4 }"
          placeholder="请输入驳回原因"
        />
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
