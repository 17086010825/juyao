<!--
 * @Description: Do not edit
 * @Date: 2023-03-15 10:33:28
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-15 10:53:58
 * @FilePath: \juyao-business\src\views\backmanagement\config\base\dialog\trade\secondHand\AgreementTypeDialog.vue
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useAgreementTypeDialog from '@/views/backmanagement/config/base/hook/trade/secondHand/useAgreementTypeDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useAgreementTypeDialog()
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
  formState.items = configState.configInfo.items

}

const init = async () => {
  await requestConfigInfo(props.moduleType)
  initForm()
}

init()
</script>

<template>
  <div v-loading="loading">
    <el-dialog :model-value="true" draggable width="560px" title="跟进" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="200px" class="jy-form" :model="formState">
        <div class="header-line" v-for="item in formState.items">
          
          <el-form-item :label="item.contractTypeName">
            <el-checkbox v-model="item.flagOnLine" label="线上起草"  :true-label="1" :false-label="0"/>
            <el-checkbox v-model="item.flagOffline" label="线下起草"  :true-label="1" :false-label="0"/>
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
