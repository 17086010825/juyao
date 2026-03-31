<!--
 * @Description: 登录配置-设置白名单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 11:06:07
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 13:20:48
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import type * as ConfigType from '@/views/backmanagement/deviceBinding/loginConfig/types'
import useLoginWhiteDialog from '@/views/backmanagement/deviceBinding/loginConfig/hook/useLoginWhiteDialog'

const emits = defineEmits(['close', 'submit'])
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ConfigType.LoginWhiteForm>({
  userId: null,
  userIdList: [],
  flagRestrict: 1,
  flagAppRestrict: 1,
})

const { closeDialog, submitForm } = useLoginWhiteDialog(formState)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="新增白名单"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item
          label="账号姓名"
          prop="userIdList"
          :rules="[
            {
              required: true,
              message: '请选择账号',
              trigger: 'change',
            },
          ]"
        >
          <PeopleSearch
            has-format
            v-model="formState.userIdList"
            placeholder="请选择账号"
            @format="(res) => (formState.userId = res.id)"
          />
        </el-form-item>
        <el-form-item
          label="不限PC登录"
          prop="flagRestrict"
          :rules="[
            {
              required: true,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.flagRestrict"
            placeholder="请选择"
            class="jy-el-select"
          >
            <el-option label="是" :value="1" />
            <el-option label="否" :value="0" />
          </el-select>
        </el-form-item>
        <el-form-item
          label="不限App登录"
          prop="flagAppRestrict"
          :rules="[
            {
              required: true,
              message: '请选择',
              trigger: 'change',
            },
          ]"
        >
          <el-select
            v-model="formState.flagAppRestrict"
            placeholder="请选择"
            class="jy-el-select"
          >
            <el-option label="是" :value="1" />
            <el-option label="否" :value="0" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef, emits)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
