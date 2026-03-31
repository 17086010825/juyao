<!--
 * @Author: bowen
 * @Date: 2023-01-29 10:55:11
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-09 16:31:25
 * @Description: 租赁房-房屋图片定位配置
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useRentHouseImagePositionDialog from '@/views/backmanagement/config/base/hook/rentHouse/useRentHouseImagePositionDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useRentHouseImagePositionDialog()
const emits = defineEmits(['close', 'submit'])
const props = defineProps({
  // 模块类型
  moduleType: {
    type: String,
    required: true,
  },
  // 列表id
  listId: {
    type: String,
    required: true,
  },
})

const ruleFormRef = ref<FormInstance>()
const formState = reactive<ConfigType.SecondHouseImagePosition>({
  // 0否1是
  flagPosition: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      const params = formState
      saveConfig(props.listId, params, emits)
    }
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
}

const init = async () => {
  await requestConfigInfo(props.moduleType)
  initForm()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="560px" title="房屋图片定位配置" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="flagPosition">
            <el-checkbox v-model="formState.flagPosition" :true-label="1" :false-label="0" label="开启上传房屋图片定位功能"
              size="large" />
          </el-form-item>
        </div>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
