<!--
 * @Author: bowen
 * @Date: 2023-01-29 10:37:27
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-14 15:00:36
 * @Description: 二手交易-设置中介费最高可收入限制
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRentHouseEntryFailedDialog from '@/views/backmanagement/config/base/hook/trade/secondHand/useDealHightCostDialog.ts'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useRentHouseEntryFailedDialog()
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
  percentage: 0,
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
    <el-dialog :model-value="true" draggable width="560px" title="中介类费用最高可收金额限制" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="280px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="percentage" label="中介类费用最高可收金额不能超过成交金额">
            <el-input v-model="formState.percentage" v-number="0" placeholder="请输入" style="width: 200px">
              <template #append>%</template>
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

