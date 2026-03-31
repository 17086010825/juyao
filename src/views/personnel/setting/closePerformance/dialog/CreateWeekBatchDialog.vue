<!--
 * @Description: 结算周期-创建周期批次
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-28 16:23:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 13:33:22
-->
<script setup lang="ts">
import dayjs from 'dayjs'
import type { FormInstance } from 'element-plus'
import type * as CycleType from '@/views/personnel/setting/closePerformance/types'
import useCreateWeekBatchDialog from '@/views/personnel/setting/closePerformance/hook/useCreateWeekBatchDialog'
import { isLoading as loading } from '@/utils/http'

const ruleFormRef = ref<FormInstance>()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  type: {
    type: String as PropType<'add' | 'edit'>,
    required: true,
  },
  listId: {
    type: String,
    default: null,
  },
  version: {
    type: Number,
    default: null,
  },
  /** 批次号 */
  batchNumber: {
    type: String,
    default: null,
  },
  startDate: {
    type: String,
    default: null,
  },
  endDate: {
    type: String,
    default: null,
  },
})

// 开始日期的禁选日期
const disabledStartDate = (time: Date) => {
  if (formState.endDate) {
    return (
      time.getTime() < new Date(formState.startDateMin).getTime() ||
      time.getTime() > new Date(formState.endDate).getTime()
    )
  } else {
    return time.getTime() < new Date(formState.startDateMin).getTime()
  }
}

// 结束日期的禁选日期
const disabledDate = (time: Date) => {
  if (formState.flagLock) {
    return time.getTime() < new Date(formState.startDate).getTime()
  } else {
    return (
      time.getTime() < new Date(formState.startDateMin).getTime() ||
      time.getTime() < new Date(formState.startDate).getTime()
    )
  }
}

const formState = reactive<CycleType.CreateWeekBatchForm>({
  id: null,
  version: null,
  startDate: null,
  endDate: null,
  startDateMin: null,
})

const { init, closeDialog, submitForm } = useCreateWeekBatchDialog(
  props,
  formState,
)

onMounted(() => {
  init()
})
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="460px"
      :title="type === 'add' ? '创建周期批次' : '修改截止日期'"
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
        label-width="100px"
        class="jy-form"
        :model="formState"
      >
        <el-form-item label="批次号" v-if="type === 'edit'">
          {{ batchNumber }}
        </el-form-item>
        <el-form-item
          label="起始日期"
          prop="startDate"
          :rules="[
            {
              required: true,
              message: '请选择起始日期',
              trigger: 'change',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.startDate"
            :disabled="formState.flagLock === 1 || type === 'edit'"
            :disabled-date="disabledStartDate"
            type="date"
            value-format="YYYY-MM-DD"
            placeholder="请选择起始日期"
          />
        </el-form-item>
        <el-form-item
          label="截止日期"
          prop="endDate"
          :rules="[
            {
              required: true,
              message: '请选择截止日期',
              trigger: 'change',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.endDate"
            :disabled-date="disabledDate"
            value-format="YYYY-MM-DD"
            type="date"
            placeholder="请选择截止日期"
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
