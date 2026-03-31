<!--
 * @Description: 新增&&修改 角色
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-22 13:02:50
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-11 09:10:44
-->
<script setup lang="ts">
import { leftAssign } from '@hz_org/utils'
import type { FormInstance } from 'element-plus'
import type * as RoleType from '@/views/backmanagement/role/types'
import { useRoleStore } from '@/views/backmanagement/role/store/roleStore'
import { isLoading as loading } from '@/utils/http'

const { closeRoleDialog, requestSaveRole, requestRoleInfo, requestUpdateRole } = useRoleStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  type: {
    type: String as PropType<RoleType.RoleDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()

const formState = reactive<RoleType.RoleDialogForm>({
  id: props.id || null,
  roleName: null,
  roleDesc: null,
})

const title = computed(() => {
  return props.type === 'add' ? '新增角色' : '编辑角色'
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      if (props.type === 'add') {
        requestSaveRole(formState)
      }

      if (props.type === 'edit') {
        requestUpdateRole(formState)
      }
    }
  })
}

// 数据拼接
const mergeFormData = async () => {
  const data: RoleType.RoleDialogForm = await requestRoleInfo(props.id)
  Object.assign(formState, leftAssign(formState, data))
}

onMounted(() => {
  if (props.type === 'edit') {
    mergeFormData()
  }
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      :title="title"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeRoleDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="角色名称"
          prop="roleName"
          :rules="[
            {
              required: true,
              message: '请输入角色名称',
              trigger: 'blur',
            },
            {
              min: 1,
              max: 50,
              message: '最多只能输入50个字符',
              trigger: 'change',
            },
          ]"
        >
          <el-input v-model="formState.roleName" placeholder="请输入角色名称" />
        </el-form-item>
        <el-form-item
          label="角色描述"
          prop="roleDesc"
          :rules="[
            {
              min: 0,
              max: 100,
              message: '最多只能输入100个字符',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.roleDesc"
            type="textarea"
            placeholder="为便于以后理解，请简单描述该角色主要工作或使用功能"
            :autosize="{ minRows: 4, maxRows: 6 }"
            maxlength="100"
            show-word-limit
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeRoleDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
