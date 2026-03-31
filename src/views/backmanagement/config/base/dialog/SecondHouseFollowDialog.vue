<!--
 * @Author: bowen
 * @Date: 2023-01-29 14:38:30
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 13:51:59
 * @Description: 二手-跟进
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseFollowDialog from '../hook/useSecondHouseFollowDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseFollowDialog()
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
const formState = reactive<ConfigType.SecondHouseFollowForm>({
  // 通话跟进算有效跟进
  isCallValid: 0,
  // 手动跟进算有效跟进 0否1是
  isManualValid: 0,
  // 通话强制跟进 0否1是
  isCallForceFollow: 0,
  // 查看业主实号强制跟进 0否1是
  isSeeNumberForceFollow: 0,
  // 查看座栋强制跟进 0否1是
  isSeeBlockForceFollow: 0,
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
      title="跟进"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState">
        <div class="header-line">
          <el-form-item>
            <el-form-item prop="isCallValid" :style="{ width: '50%' }">
              <el-checkbox
                v-model="formState.isCallValid"
                :true-label="1"
                :false-label="0"
                label="通话跟进算有效跟进"
                size="large"
              />
            </el-form-item>
            <el-form-item prop="isManualValid" :style="{ width: '50%' }">
              <el-checkbox
                v-model="formState.isManualValid"
                :true-label="1"
                :false-label="0"
                label="手动跟进算有效跟进"
                size="large"
              />
            </el-form-item>
          </el-form-item>
        </div>
        <div class="header-line">
          <el-form-item>
            <el-form-item prop="isCallForceFollow" :style="{ width: '50%' }">
              <el-checkbox
                v-model="formState.isCallForceFollow"
                :true-label="1"
                :false-label="0"
                label="通话强制跟进"
                size="large"
              />
            </el-form-item>
            <el-form-item prop="isSeeNumberForceFollow" :style="{ width: '50%' }">
              <el-checkbox
                v-model="formState.isSeeNumberForceFollow"
                :true-label="1"
                :false-label="0"
                label="查看业主实号强制跟进"
                size="large"
              />
            </el-form-item>
          </el-form-item>
        </div>
        <div class="header-line">
          <el-form-item prop="isSeeBlockForceFollow" :style="{ width: '50%' }">
            <el-checkbox
              v-model="formState.isSeeBlockForceFollow"
              :true-label="1"
              :false-label="0"
              label="查看座栋强制跟进"
              size="large"
            />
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

<style lang="scss" scoped>
.header-line {
  border-bottom: 1px solid #e4e7ec;
  :deep(.el-form-item) {
    margin-bottom: 5px;
    margin-top: 5px;
  }
}
</style>
