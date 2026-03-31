<!--
 * @Description: 新增&&修改 职务
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-23 08:47:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-11 09:10:13
-->
<script setup lang="ts">
import { leftAssign } from '@hz_org/utils'
import type { FormInstance } from 'element-plus'
import type * as JobType from '@/views/backmanagement/job/types'
import { useJobStore } from '@/views/backmanagement/job/store/jobStore'
import { isLoading as loading } from '@/utils/http'

const { closeJobDialog, requestSaveJob, requestJobInfo, requestUpdateJob } = useJobStore()

const props = defineProps({
  id: {
    type: String,
    default: null,
  },
  type: {
    type: String as PropType<JobType.JobDialogType>,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<JobType.JobDialogForm>({
  id: props.id || null,
  jobName: null,
  jobFlagBond: 1,
  jobDescribe: null,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid, fields) => {
    if (valid) {
      if (props.type === 'add') {
        requestSaveJob(formState)
      }
      if (props.type === 'edit') {
        requestUpdateJob(formState)
      }
    }
  })
}

const mergeFormData = async () => {
  const data = await requestJobInfo(props.id)
  Object.assign(formState, leftAssign(formState, data))
}

const title = computed(() => {
  return props.type === 'add' ? '新增职务' : '编辑职务'
})

if (props.type === 'edit') {
  mergeFormData()
}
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
      :before-close="closeJobDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="职务名称"
          prop="jobName"
          :rules="[
            {
              required: true,
              message: '请输入职务名称',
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
          <el-input v-model="formState.jobName" placeholder="请输入职务名称" />
        </el-form-item>
        <el-form-item
          label="是否保证金"
          prop="jobFlagBond"
          :rules="[
            {
              required: true,
              message: '请选择',
              trigger: 'blur',
            },
          ]"
        >
          <el-radio-group v-model="formState.jobFlagBond">
            <el-radio :label="1">是</el-radio>
            <el-radio :label="0">否</el-radio>
          </el-radio-group>
        </el-form-item>
        <el-form-item
          label="职务描述"
          prop="jobDescribe"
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
            v-model="formState.jobDescribe"
            type="textarea"
            placeholder="职务和提成规则相关，请对职务进行简单描述"
            :autosize="{ minRows: 4, maxRows: 6 }"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeJobDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
