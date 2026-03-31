<!--
 * @Author: bowen
 * @Date: 2023-01-29 11:14:06
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 13:51:16
 * @Description: 二手-隐号通话
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondHouseTellHiddenDialog from '../hook/useSecondHouseTellHiddenDialog'
import { isLoading as loading } from '@/utils/http'

const { configState, closeDialog, requestConfigInfo, saveConfig } = useSecondHouseTellHiddenDialog()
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
const infoVisible = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ConfigType.SecondHouseReviewedForm>({
  // 0否1是
  isOpen: 0,
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      const params = formState

      console.log('params::::>>>>>', params)
      await saveConfig(props.listId, params, emits)
      infoVisible.value = false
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
      title="隐号功能"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState">
        <div class="form-header">
          <el-form-item prop="isOpen">
            <el-checkbox
              v-model="formState.isOpen"
              :true-label="1"
              :false-label="0"
              label="开启隐号功能"
              size="large"
            />
          </el-form-item>
        </div>
      </el-form>
      <el-dialog v-model="infoVisible" width="30%" title="提示" append-to-body>
        <template v-if="formState.isOpen">
          <div>1.请确认经纪人已成功绑定隐号,若未绑定APP端将无法使用"打电话"功能</div>
          <div>2.开启隐号的同时将自动开启"通话算有效跟进"配置,若无需开启请自行移步"跟进"配置中手动关闭</div>
        </template>
        <template v-else>
          <div>1.关闭隐号的同时将自动关闭"通话算有效跟进"配置</div>
          <div>2.关闭隐号的同时将自动开启"手动跟进算有效跟进"配置</div>
          <div>3.请您确认已配置"写跟进"功能的按钮权限及数据权限，若未配置将不存在有效跟进，房源将会到期掉入淘宝池</div>
        </template>
        <template #footer>
          <span class="dialog-footer">
            <el-button @click="infoVisible = false">取消</el-button>
            <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">{{
              formState.isOpen ? '确认开启' : '确认关闭'
            }}</el-button>
          </span>
        </template>
      </el-dialog>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="infoVisible = true">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
