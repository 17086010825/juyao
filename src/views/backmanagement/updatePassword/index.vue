<!--
 * @Description: 修改密码
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 20:39:04
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 19:10:17
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRules from '@/hook/useRules'
import type * as UpdatePasswordType from '@/views/backmanagement/updatePassword/types'
import useUpdatePassword from '@/views/backmanagement/updatePassword/hook/useUpdatePassword'
import { isLoading as loading } from '@/utils/http'

const formRule = useRules()
const emits = defineEmits(['close', 'submit'])
const formRef = ref<null>()
const formState = reactive<UpdatePasswordType.UpdatePasswordForm>({
  oldPassword: null,
  newPassword: null,
  confirmPassword: null,
})

const { submitForm, handleCancel } = useUpdatePassword(formState)
</script>

<template>
  <div v-loading="loading">
    <el-form
      ref="formRef"
      status-icon
      label-width="120px"
      class="jy-form"
      :model="formState"
    >
      <el-form-item
        label="旧密码"
        prop="oldPassword"
        :rules="[
          {
            required: true,
            message: '请输入旧密码',
            trigger: 'blur',
          },
        ]"
      >
        <el-input
          v-model="formState.oldPassword"
          placeholder="请输入旧密码"
          clearable
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        label="新密码"
        prop="newPassword"
        :rules="
          formRule.confirmPasswordRule({
            required: true,
            message: '请输入新密码',
            newField: 'newPassword',
            confirmField: 'confirmPassword',
            formRef: formRef,
            form: formState,
          })
        "
      >
        <el-input
          v-model="formState.newPassword"
          placeholder="请输入新密码"
          clearable
          style="width: 300px"
        />
      </el-form-item>
      <el-form-item
        label="再次确定新密码"
        prop="confirmPassword"
        :rules="
          formRule.confirmPasswordRule({
            required: true,
            message: '请输入新密码',
            newField: 'newPassword',
            confirmField: 'confirmPassword',
            formRef: formRef,
            form: formState,
          })
        "
      >
        <el-input
          v-model="formState.confirmPassword"
          placeholder="请再次输入新密码"
          clearable
          style="width: 300px"
        />
      </el-form-item>
    </el-form>
    <div class="submit-footer">
      <el-button @click="handleCancel">取 消</el-button>
      <el-button
        :loading="loading"
        type="primary"
        @click="submitForm(formRef, emits)"
        >确 定</el-button
      >
    </div>
  </div>
</template>

<style lang="scss" scoped>
.submit-footer {
  padding-top: 20px;
  padding-left: 280px;
}
</style>
