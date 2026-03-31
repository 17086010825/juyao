<!--
 * @Description: pc设备绑定 通过
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-13 21:49:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-14 08:36:43
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useVerifyPassDialog from '@/views/backmanagement/deviceBinding/pc/hook/useVerifyPassDialog'
import { isLoading as loading } from '@/utils/http'

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  version: {
    type: Number,
    default: null,
  },
})
const ruleFormRef = ref<FormInstance>()
const emits = defineEmits(['close', 'submit'])
const formState = reactive({
  id: props.id,
  departmentId: null,
  departmentIdList: null,
  version: props.version,
})
const { closeDialog, submitForm } = useVerifyPassDialog(formState)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="通过"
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
        label-width="140px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item
          label="选择设备所在部门"
          prop="deptIdList"
          :rules="[
            {
              required: true,
              message: '请选择设备所在部门',
              trigger: 'change',
            },
          ]"
        >
          <DeptSearch
            has-format
            v-model="formState.departmentIdList"
            placeholder="请选择所在部门"
            @format="(res) => (formState.departmentId = res.id)"
          />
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
