<!--
 * @Description: 基础配置-审批配置（二手）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-18 10:14:36
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 13:27:04
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\dialog\SecondAuditConfigDialog.vue
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import useSecondAuditConfigDialog from '@/views/backmanagement/config/base/hook/useSecondAuditConfigDialog'
import { isLoading as loading } from '@/utils/http'

const {
  configState,
  enumMap,
  initEnums,
  closeSecondAuditConfigDialog,
  requestConfigInfo,
  requestSaveAuditConfig,
  convertNumberToBoolean,
  convertBooleanToNumber,
} = useSecondAuditConfigDialog()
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
const formState = reactive<ConfigType.SecondAuditConfigForm>({
  // 新增房源开启审核
  isAddHouse: false,
  // 开盘开启审核
  isOpening: false,
  // 淘宝开启审核
  isTaoBao: false,
  // 变更无效开启审核
  isChange: false,
  // 公转私开启审核
  isTransferPrivate: false,
  // 钥匙人开启审核
  isKeyMan: false,
  // 房屋图片人变更申请开启审核
  isPictureUser: false,
  // 户型图片人变更申请开启审核
  isFloorUser: false,
  // VR拍摄人变更申请开启审核
  isVRUser: false,
  // 新装房开启审核
  newRoom: false,
  // 独家人开启审核
  exclusivePerson: false,
  // 修改业主电话开启审核
  modifyOwnerPhone: false,
})

const submitForm = async () => {
  const params = convertBooleanToNumber(formState)
  requestSaveAuditConfig(props.listId, params, emits)
}

const initForm = () => {
  const convertData = convertNumberToBoolean(configState.configInfo)
  Object.assign(formState, convertData)
}

const list = []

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
      width="460px"
      title="审批配置"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeSecondAuditConfigDialog(emits)
        }
      "
    >
      <div class="checkbox-form-list">
        <el-checkbox v-model="formState.isAddHouse" label="新增房源开启审核" size="large" />
        <el-checkbox v-model="formState.isOpening" label="开盘开启审核" size="large" />
        <el-checkbox v-model="formState.isTaoBao" label="淘宝开启审核" size="large" />
        <el-checkbox v-model="formState.isChange" label="变更无效开启审核" size="large" />
        <el-checkbox v-model="formState.isTransferPrivate" label="公转私开启审核" size="large" />
        <el-checkbox v-model="formState.isKeyMan" label="钥匙人开启审核" size="large" />
        <el-checkbox v-model="formState.isPictureUser" label="房屋图片人变更申请开启审核" size="large" />
        <el-checkbox v-model="formState.isFloorUser" label="户型图片人变更申请开启审核" size="large" />
        <el-checkbox v-model="formState.isVRUser" label="VR拍摄人变更申请开启审核" size="large" />
        <el-checkbox v-model="formState.newRoom" label="新装房开启审核" size="large" />
        <el-checkbox v-model="formState.exclusivePerson" label="独家人开启审核" size="large" />
        <el-checkbox v-model="formState.modifyOwnerPhone" label="修改业主电话开启审核" size="large" />
      </div>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeSecondAuditConfigDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped>
.checkbox-form-list {
  display: grid;
  padding-left: 20px;
}
:deep(.el-dialog__body) {
  padding-top: 10px;
}
</style>
