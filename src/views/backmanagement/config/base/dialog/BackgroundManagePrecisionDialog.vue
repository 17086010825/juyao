<!--
 * @Author: bowen
 * @Date: 2023-01-30 10:45:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 13:52:24
 * @Description: 管理后台-门店精耕小区
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useBackgroundManagePrecisionDialog from '@/views/backmanagement/config/base/hook/useBackgroundManagePrecisionDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useBackgroundManagePrecisionDialog()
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
const formState = reactive<ConfigType.BackgroundManagePrecisionForm>({
  // 设置次数
  storeNum: 0,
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
      title="门店精耕小区数量"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="220px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="storeNum" label="门店最多可配置精耕小区数量">
            <el-input v-model="formState.storeNum" v-number="0" placeholder="请输入" style="width: 200px">
              <template #append>个</template>
            </el-input>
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
