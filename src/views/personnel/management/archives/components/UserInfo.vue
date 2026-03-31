<!--
 * @Description: 用户信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-21 14:00:51
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 13:44:30
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { checkEmail } from '@/utils/form'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { requestArchivesUserInfo, requestUpdateUserInfo } = useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.UserInfoForm>({
  userId: null,
  // 用户名
  userNick: null,
  // 邮箱
  userEmail: null,
  // 录入人
  createByName: null,
  // 是否黑名单
  flagBlack: 0,
  // 用户状态
  userStatusName: null,
  // mac授权地址
  mac: null,
  // 版本号
  version: null,
})

const handleEdit = () => {
  isEditing.value = !isEditing.value
}

const handleCancel = () => {
  isEditing.value = !isEditing.value
  mergeFormData(`${route.params.id}`)
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      await requestUpdateUserInfo(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesUserInfo(id)
  Object.assign(formState, result)
}

const init = () => {
  if (route.params.id) {
    mergeFormData(`${route.params.id}`)
  }
}

init()
</script>

<template>
  <div class="user-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="用户名" min-width="120px">{{ formState.userNick || '-' }}</el-descriptions-item>
        <el-descriptions-item label="邮箱" min-width="120px">
          <el-form-item
            prop="userEmail"
            :rules="[
              {
                required: false,
                validator: checkEmail,
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.userEmail" placeholder="请输入邮箱" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="录入人">{{ formState.createByName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="是否黑名单">
          <el-form-item prop="flagBlack">
            <el-radio-group v-model="formState.flagBlack">
              <el-radio :label="1">是</el-radio>
              <el-radio :label="0">否</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="最后登录时间">{{ formState.lastLoginTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="创建时间">{{ formState.createTime || '-' }}</el-descriptions-item>
        <el-descriptions-item label="用户状态">{{ formState.userStatusName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="授权MAC地址">{{ formState.mac || '-' }}</el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.user-info-box {
  background-color: #fff;
  .box-btn {
    display: flex;
    justify-content: flex-end;
    padding-right: 2px;
    padding-bottom: 10px;
  }
  :deep(.el-form-item) {
    margin-bottom: 0 !important;
  }
  :deep(.el-radio__input.is-disabled.is-checked .el-radio__inner) {
    border-color: #409eff !important;
    background-color: #409eff !important;
  }
  :deep(.el-radio__input.is-disabled + span.el-radio__label) {
    color: #409eff !important;
  }
  :deep(.el-input.is-disabled .el-input__inner) {
    color: #606266 !important;
    -webkit-text-fill-color: #606266 !important;
  }
}
</style>
