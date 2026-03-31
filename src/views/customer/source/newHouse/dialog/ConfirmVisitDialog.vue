<!--
 * @Description: 确认到访Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-17 17:47:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-27 09:44:36
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import useConfirmVisitDialog from '@/views/customer/source/newHouse/hook/useConfirmVisitDialog'
import { isLoading as loading } from '@/utils/http'
import useUpload from '@/hook/useUpload'
import dayjs from 'dayjs'

const { token, action } = useUpload()
const {
  confirmVisitState,
  closeConfirmVisitDialog,
  requestSaveConfirmVisit,
  requestVisitInfo,
  requestUpdateVisit,
} = useConfirmVisitDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 报备id
  taskId: {
    type: String,
    required: true,
  },
  // 到访类型
  type: {
    type: String as PropType<'edit' | 'confirm'>,
    required: true,
  },
  // 到访楼盘名称
  houseName: {
    type: String,
    required: true,
  },
  // 报备时间
  reportTime: {
    type: String,
    required: true,
  },
})

// 约看时间(默认当前时间+1小时)
const defaultTime = dayjs().subtract(1, 'day').format('YYYY-MM-DD HH:mm:ss')
const ruleFormRef = ref<FormInstance>()
const formState = reactive<CustomerType.ConfirmVisitForm>({
  id: null,
  taskId: props.taskId,
  visitTime: null,
  visitUrl: [],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)

      // 到访时间不能小于报备时间
      if (dayjs(formState.visitTime).isBefore(dayjs(props.reportTime))) {
        return ElMessage.error('到访时间不能在报备时间之前!')
      }

      // 确认到访
      if (props.type === 'confirm') {
        requestSaveConfirmVisit(formState, emits)
      }

      // 编辑到访
      if (props.type === 'edit') {
        requestUpdateVisit(formState.id, formState, emits)
      }
    }
  })
}

const handleUpload = (imgList: string[]) => {
  formState.visitUrl = imgList
}

watch(
  () => formState.visitUrl,
  (nVal, oVal) => {
    // 手动清除表单校验错误信息
    if (nVal?.length > 0) {
      ruleFormRef.value.clearValidate('visitUrl')
    }
  },
)

// 禁止选择报备时间之前的时间
const disabledDate = (time: Date) => {
  const disabledDateTime = dayjs()
    .subtract(1, 'day')
    .format('YYYY-MM-DD HH:mm:ss')
  return time.getTime() < new Date(disabledDateTime).getTime()
}

onBeforeMount(async () => {
  if (props.type === 'edit') {
    await requestVisitInfo(props.taskId)
    formState.visitTime = confirmVisitState.visitData?.visitTime
    formState.visitUrl = confirmVisitState.visitData?.visitUrl ?? []
    formState.id = confirmVisitState.visitData?.id
  }
})
// const init = async () => {
//   if (props.type === 'edit') {
//     await requestVisitInfo(props.taskId)
//     formState.visitTime = confirmVisitState.visitData?.visitTime
//     formState.visitUrl = confirmVisitState.visitData?.visitUrl ?? []
//     formState.id = confirmVisitState.visitData?.id
//   }
// }

// init()
</script>

<template>
  <div v-loading="loading" class="confirm-visit-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="500px"
      title="确认到访"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeConfirmVisitDialog(emits)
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
        <el-form-item label="到访楼盘">{{ houseName || '-' }} </el-form-item>
        <el-form-item
          label="到访时间"
          prop="visitTime"
          :rules="[
            {
              required: true,
              message: '请选择到访时间',
              trigger: 'change',
            },
          ]"
        >
          <el-date-picker
            v-model="formState.visitTime"
            type="datetime"
            placeholder="请选择到访时间"
            :disabled-date="disabledDate"
            format="YYYY/MM/DD HH:mm:ss"
            value-format="YYYY-MM-DD HH:mm:ss"
            style="width: 300px"
            :default-time="defaultTime"
          />
        </el-form-item>
        <el-form-item
          label="到访凭证"
          prop="visitUrl"
          :rules="{
            required: true,
            message: '请上传到访凭证',
            trigger: 'change',
          }"
        >
          <ImageUpload
            file-type="business_guest_house_task"
            :action="action"
            :token="token"
            :img-list="formState.visitUrl"
            :width="140"
            :height="120"
            :max="9"
            @upload="handleUpload"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeConfirmVisitDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
:deep(.el-dialog__body) {
  padding-top: 10px;
  padding-bottom: 0;
}
</style>
