<!--
 * @Description: 新增&&编辑 数据权限
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 15:17:02
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-17 13:12:08
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as PermType from '@/views/backmanagement/perm/types'
import { usePermStore } from '@/views/backmanagement/perm/store/permStore'
import { isLoading as loading } from '@/utils/http'

const { closePermDialog, requestSavePerm, requestPermInfo, requestUpdatePerm } = usePermStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  type: {
    type: String as PropType<PermType.PermDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<PermType.PermDialogForm>({
  id: props.id,
  permName: null,
  permDescribe: null,
  version: 0,
})

const title = computed(() => {
  return props.type === 'add' ? '新增数据权限' : '编辑数据权限'
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      if (props.type === 'add') {
        requestSavePerm(formState)
      }
      if (props.type === 'edit') {
        requestUpdatePerm(formState)
      }
    }
  })
}

const mergeFormData = async () => {
  const data = await requestPermInfo(props.id)
  Object.assign(formState, data)
}

if (props.type === 'edit') mergeFormData()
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
      :before-close="closePermDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="权限名称"
          prop="permName"
          :rules="[
            {
              required: true,
              message: '请输入权限名称',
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
          <el-input v-model="formState.permName" placeholder="请输入权限名称" />
        </el-form-item>
        <el-form-item
          label="权限描述"
          prop="permDescribe"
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
            v-model="formState.permDescribe"
            type="textarea"
            placeholder="为便于以后理解，请简单描述该数据权限范围"
            :autosize="{ minRows: 4, maxRows: 6 }"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closePermDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
