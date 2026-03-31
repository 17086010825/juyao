<!--
  * @Description: 驳回原因
  * @Version: 1.0
  * @Author: zengxianghui
  * @Date: 2022-12-05 15:45:17
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-13 16:00:13
  -->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { isLoading as loading } from '@/utils/http'
import { ElMessage } from 'element-plus'
import * as api from '@/api/reject'

const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 驳回原因字段
  field: {
    type: String,
    required: true,
  },
  // 驳回接口
  fetchFn: {
    type: String,
    required: true,
  },
  // 驳回参数
  params: {
    type: Object,
    default: () => {
      return {}
    },
  },
  // 驳回原因是否必填
  isRequired: {
    type: Boolean,
    default: true,
  },
  // 最大输入长度
  maxLength: {
    type: Number,
    default: 1000,
  },
  //驳回接口传参类型
  transfer: {
    type: Boolean,
    default: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  content: '',
})

const closeRejectDialog = () => {
  emits('close')
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      if (props.transfer) {
        const fetchParams = {
          ...props.params,
          [`${props.field}`]: formState.content,
        }
        console.log('🚀 ~ file: RejectDialog.vue:59 ~ awaitformEl.validate ~ fetchParams', fetchParams)
        await api[`${props.fetchFn}`](fetchParams)
        ElMessage.success('操作成功')
        emits('submit')
      } else {
        emits('submit', formState)
      }
    }
  })
}
</script>

<template>
  <div v-loading="loading" class="reject-dialog-container">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      title="驳回"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="closeRejectDialog"
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="驳回原因"
          prop="content"
          :rules="[
            {
              required: props.isRequired,
              message: '请输入驳回原因',
              trigger: 'blur',
            },
          ]"
        >
          <el-input
            v-model="formState.content"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 4 }"
            placeholder="请输入驳回原因"
            show-word-limit
            :maxlength="maxLength"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeRejectDialog">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.reject-dialog-container {
  :deep(.el-dialog__body) {
    padding-top: 10px;
    padding-bottom: 10px;
  }
}
</style>
