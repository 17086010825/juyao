<!--
 * @Description: 二手交易-分成规则说明
 * @Date: 2023-03-14 15:19:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-14 15:57:17
 * @FilePath: \juyao-business\src\views\backmanagement\config\base\dialog\trade\secondHand\SharingRuleDialog.vue
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSharingRuleDialog from '@/views/backmanagement/config/base/hook/trade/secondHand/useSharingRuleDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useSharingRuleDialog()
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
  message: '',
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
    <el-dialog :model-value="true" draggable width="560px" title="分成规则说明" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="isOpen" lablabel-width="0">
            <el-input v-model="formState.message" autosize type="textarea" 
              placeholder="分成规则说明会展示给经纪人或店长，为了使经纪人或店长对分成更了解，请尽量详细描述" />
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