<!--
 * @Description: 转移房源密码校验
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-18 09:09:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-18 09:38:39
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'

const emits = defineEmits(['close', 'submit'])
const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  id: null,
  password: null,
})

const closeDialog = () => {
  emits('close')
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      emits('submit', formState)
    }
  })
}
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="请输入登录密码"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label-width="0"
          prop="password"
          :rules="[
            {
              required: true,
              message: '请输入登录密码',
              trigger: 'blur',
            },
          ]"
        >
          <el-input v-model="formState.password" placeholder="请输入请输入登录密码" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
