<!--
 * @Description:报备审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-03 11:47:59
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-10 09:57:20
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import useReportAttentionDialog from '@/views/house/newHouse/reportAcceptance/hook/useReportAttentionDialog'
import { isLoading as loading } from '@/utils/http'

const { closeReportAttentionDialog, requestSaveReportAttention } = useReportAttentionDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 列表id
  id: {
    type: String,
    required: true,
  },
  // 版本号
  version: {
    type: Number,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<NewHouseType.ReportAttentionForm>({
  id: props.id,
  remark: null,
  remarkUrl: [],
  version: props.version,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::', formState)
      requestSaveReportAttention(formState, emits)
    }
  })
}

const handleUpload = (imgList: string[]) => {
  formState.remarkUrl = imgList
}
</script>

<template>
  <div v-loading="loading" class="report-attention-dialog">
    <el-dialog
      :model-value="true"
      draggable
      width="660px"
      title="填写注意事项"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeReportAttentionDialog(emits)
        }
      "
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="100px"
        class="jy-form"
        :model="formState"
        style="padding-top: 16px"
      >
        <el-form-item
          label="注意事项"
          prop="remark"
          :rules="[
            {
              required: false,
              min: 1,
              max: 1000,
              trigger: 'change',
              message: '1~1000个字符',
            },
          ]"
        >
          <el-input
            v-model="formState.remark"
            type="textarea"
            :autosize="{ minRows: 4, maxRows: 6 }"
            show-word-limit
            maxlength="1000"
            placeholder="请输入备注信息"
            style="width: 100%"
          />
        </el-form-item>
        <el-form-item
          label="图片"
          prop="remarkUrl"
          :rules="[
            {
              required: false,
              message: '请上传图片',
              trigger: 'blur',
            },
          ]"
        >
          <ImageUpload
            file-type="business_guest_house_task"
            :img-list="formState.remarkUrl"
            :width="140"
            :height="120"
            @upload="handleUpload"
          />
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeReportAttentionDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
// :deep(.report-attention-dialog .el-dialog__body) {
//   padding-top: 20px;
// }
</style>
