<!--
 * @Author: bowen
 * @Date: 2023-01-30 08:28:46
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 09:07:27
 * @Description:辅助模块-通知公告弹窗配置
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useNoticeDialog from '@/views/backmanagement/config/base/hook/useNoticeDialog'
import { isLoading as loading } from '@/utils/http'

const {
  configState,
  enumMap,
  initEnums,
  closeDialog,
  requestConfigInfo,
  saveConfig,
} = useNoticeDialog()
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
  noticeNum: '',
  timeNum: '',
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
  if (!configState.configInfo?.noticeNum) {
    formState.noticeNum = ''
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
    <el-dialog
      :model-value="true"
      draggable
      width="760px"
      title="通知公告弹窗配置"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon class="jy-form" :model="formState">
        <el-form-item prop="noticeNum" label="">
          可同时投放
          <el-input
            v-model="formState.noticeNum"
            v-number="0"
            placeholder="请输入"
            style="width: 150px; margin: 0 12px"
          />
          个通知公告
          <div class="tip">(不可超过5个)</div>
        </el-form-item>
        <el-form-item prop="timeNum" label="">
          距离上次弹出公告时间
          <el-input
            v-model="formState.timeNum"
            v-number="0"
            placeholder="请输入"
            style="width: 150px; margin: 0 12px"
          />
          小时,才会弹出下一个通知公告
          <div class="tip">(不可超过24小时)</div>
        </el-form-item>
        <el-form-item
          label=" 同时投放多个公告时,按照创建时间依次播放通知公告"
          :rules="[{ required: true }]"
        >
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
          <el-button
            :loading="loading"
            type="primary"
            @click="submitForm(ruleFormRef)"
            >确定</el-button
          >
        </span>
      </template>
    </el-dialog>
  </div>
</template>
<style scoped lang="scss"></style>
