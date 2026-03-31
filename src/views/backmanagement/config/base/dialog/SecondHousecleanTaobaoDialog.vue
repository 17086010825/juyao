<!--
 * @Author: wudongyu
 * @Date: 2023-01-30 08:28:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 09:37:27
 * @Description:二手-淘宝池自动清理
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseCleanTaobaoDialog from '@/views/backmanagement/config/base/hook/useSecondHouseCleanTaobaoDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseCleanTaobaoDialog()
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
const formState = reactive({
  day: '',
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      console.log('params::::>>>>>', formState)
      saveConfig(props.listId, formState, emits)
    }
  })
}

const initForm = () => {
  Object.assign(formState, configState.configInfo)
  if (!configState.configInfo?.day) {
    formState.day = ''
  }
}

const init = async () => {
  await initEnums()
  await requestConfigInfo(props.moduleType)
  initForm()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="760px" title="淘宝池数据定期清理" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="100px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="day" label="房源掉落淘宝池后定期清理天数">
            <el-input v-model="formState.day" v-number="0" placeholder="15" style="width: 200px" />天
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
