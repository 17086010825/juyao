<!--
 * @Author: bowen
 * @Date: 2023-01-30 14:15:32
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 14:20:59
 * @Description: 限时/闪卖
-->

<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseFlashTimeDialog from '@/views/backmanagement/config/base/hook/useSecondHouseFlashTimeDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseFlashTimeDialog()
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
const formState = reactive<ConfigType.SecondHouseFlashTimeForm>({
  isOpenLimit: 0,
  isOpenFlash: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      const params = formState

      console.log('params::::>>>>>', params)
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
    <el-dialog
      :model-value="true"
      draggable
      width="560px"
      title="限时/闪卖"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState">
        <el-form-item>
          <el-form-item prop="isOpenLimit" :style="{ width: '50%' }">
            <el-checkbox
              v-model="formState.isOpenLimit"
              :true-label="1"
              :false-label="0"
              label="开启限时"
              size="large"
            />
          </el-form-item>
          <el-form-item prop="isOpenFlash" :style="{ width: '50%' }">
            <el-checkbox
              v-model="formState.isOpenFlash"
              :true-label="1"
              :false-label="0"
              label="开启闪卖"
              size="large"
            />
          </el-form-item>
        </el-form-item>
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
