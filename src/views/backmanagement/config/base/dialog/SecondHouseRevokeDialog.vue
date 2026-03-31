<!--
 * @Author: bowen
 * @Date: 2023-01-30 13:44:03
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 13:51:43
 * @Description: 二手-通知撤单
-->

<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseRevokeDialog from '@/views/backmanagement/config/base/hook/useSecondHouseRevokeDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseRevokeDialog()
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
const formState = reactive<ConfigType.SecondHouseRevokeForm>({
  // 设置次数
  days: 0,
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
      title="通知撤单"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="240px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="days" label="通知撤单后多少天不处理自动转失效">
            <el-input v-model="formState.days" v-number="0" placeholder="请输入" style="width: 200px">
              <template #append>天</template>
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
