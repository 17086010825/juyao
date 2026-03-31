<!--
 * @Description: 无效池分配
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-23 16:10:49
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-23 16:20:10
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { isLoading as loading } from '@/utils/http'
import useAllocationInvalidDialog from '@/views/customer/source/management/hook/useAllocationInvalidDialog'

const { closeAllocationInvalidDialog, requestSubmitAllocation, requestSubmitBatchAllocation } =
  useAllocationInvalidDialog()
const props = defineProps({
  // 单个分配id
  id: {
    type: String,
    default: null,
  },
  // 批量分配ids
  ids: {
    type: Array as PropType<string[]>,
    default: () => [],
  },
  type: {
    type: String as PropType<'single' | 'batch'>,
    required: true,
  },
})
const emits = defineEmits(['submit', 'close'])
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.AllocationDialogForm>({
  id: props.id,
  ids: props.ids,
  brokerId: null,
  brokerIds: [],
  version: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      if (props.type === 'single') {
        requestSubmitAllocation(formState, emits)
      } else if (props.type === 'batch') {
        requestSubmitBatchAllocation(formState, emits)
      }
    }
  })
}

const title = computed(() => {
  return props.type === 'single' ? '分配' : '批量分配'
})

watch(
  () => formState.brokerIds,
  (nVal) => {
    formState.brokerId = nVal?.length > 0 ? nVal[nVal.length - 1] : null
  }
)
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
      :before-close="
        () => {
          closeAllocationInvalidDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <el-form-item
          label="经纪人"
          prop="brokerIds"
          :rules="[
            {
              required: true,
              message: '请选择经纪人',
              trigger: 'change',
            },
          ]"
        >
          <PeopleSearch ref="peopleSearchRef" v-model="formState.brokerIds" />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeAllocationInvalidDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
