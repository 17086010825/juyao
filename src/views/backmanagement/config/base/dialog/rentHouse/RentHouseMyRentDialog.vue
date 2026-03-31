<!--
 * @Author: wudongyu
 * @Date: 2023-01-30 08:28:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 11:00:15
 * @Description:租赁房-设置我租房源关键信息配置
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useRentHouseMyRentDialog from '@/views/backmanagement/config/base/hook/rentHouse/useRentHouseMyRentDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, enumMap, initEnums, closeDialog, requestConfigInfo, saveConfig } = useRentHouseMyRentDialog()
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
  protectionDay: '',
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
  if (!configState.configInfo?.protectionDay) {
    formState.protectionDay = ''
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
    <el-dialog :model-value="true" draggable width="760px" title="我租房源关键信息保护期" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="240px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="protectionDay" label="房源成交多久后释放座栋号及联系方式">
            <el-input v-model="formState.protectionDay" v-number="0" placeholder="15" style="width: 200px" />天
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
