<!--
 * @Author: bowen
 * @Date: 2022-09-23 15:03:14
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 11:21:33
 * @Description: modal模板
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { saveConfig } from '@/api/house/newHouse/platformConfiguration'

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
  configurationName: '',
  remark: '',
  version: 0,
})

// 按钮提交loading
const submitLoading = ref(false)

// modal form ref
const modalFormRef = ref(null)

const form = reactive(defaultParams())

const rules = reactive({
  configurationName: [
    { required: true, message: '请输入平台名称', trigger: 'blur' },
    { max: 100, message: '请控制字数在100内', trigger: 'blur' },
  ],
  remark: [{ max: 50, message: '请控制字数在50内', trigger: 'blur' }],
})

const submit = () => {
  // 提交时进行表单校验
  modalFormRef.value.validate(async (valid) => {
    if (valid) {
      saveConfig(form).then((res) => {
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
      <el-form-item prop="configurationName" label="平台名称">
        <el-input v-model="form.configurationName" placeholder="请输入平台名称" />
      </el-form-item>
      <el-form-item prop="remark" label="备注">
        <el-input v-model="form.remark" type="textarea" placeholder="请输入" :rows="3" />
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
