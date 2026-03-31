<!--
 * @Author: bowen
 * @Date: 2023-01-29 10:00:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 13:20:49
 * @Description: 客源-合作客
-->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useGuestPartnersDialog from '@/views/backmanagement/config/base/hook/useGuestPartnersDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, requestSaveGuestPartners } = useGuestPartnersDialog()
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
const formState = reactive<ConfigType.GuestPartnersForm>({
  // 最大业绩比例
  proportionMax: null
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      // 校验最大百分比
      if (formState.proportionMax > 20) {
        return ElMessage.error(`自留业绩比例百分比不能超过20%`)
      }

      requestSaveGuestPartners(props.listId, formState, emits)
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
    <el-dialog :model-value="true" draggable width="560px" title="合作客配置" :close-on-click-modal="false"
      :close-on-press-escape="false" :before-close="
        () => {
          closeDialog(emits)
        }
      ">
      <el-form ref="ruleFormRef" status-icon label-width="200px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="proportionMax" label="发起人自留业绩比例最大值" :rules="[{ required: true, message: '请输入自留业绩比例百分比' }]">
            <el-input v-model="formState.proportionMax" v-number="0" placeholder="请输入自留业绩比例百分比" style="width: 200px">
              <template #append>%</template>
            </el-input>
          </el-form-item>
          <el-form-item label="">
            <div>发起合作客时最多只能留整单的20%业绩</div>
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
