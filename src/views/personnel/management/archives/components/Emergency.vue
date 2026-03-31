<!--
 * @Description: 紧急联系人
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-24 14:54:26
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-08 11:29:16
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { checkTel } from '@/utils/form'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { initEnums, enumMap, requestArchivesEmergency, requestUpdateEmergency } = useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.EmergencyForm>({
  // 用户id
  userId: null,
  // 人事唯一id
  staffId: null,
  // 紧急联系人姓名
  callUserName: null,
  // 紧急联系人电话
  callUserTel: null,
  // 紧急联系人关系
  callUserType: null,
  // 版本号
  version: 0,
})

const handleEdit = () => {
  isEditing.value = !isEditing.value
}

const handleCancel = () => {
  isEditing.value = !isEditing.value
  mergeFormData(`${route.params.id}`)
}

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      await requestUpdateEmergency(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesEmergency(id)
  Object.assign(formState, result)
}

const init = async () => {
  await initEnums()
  if (route.params.id) {
    mergeFormData(`${route.params.id}`)
  }
}

init()
</script>

<template>
  <div class="emergency-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="紧急联系人姓名" min-width="120px">
          <el-form-item
            prop="callUserName"
            :rules="[
              {
                required: false,
                min: 2,
                max: 50,
                message: '2~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.callUserName" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="电话" min-width="120px">
          <el-form-item
            prop="callUserTel"
            :rules="[
              {
                required: false,
                validator: checkTel,
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.callUserTel" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="关系" min-width="120px">
          <el-form-item
            prop="callUserType"
            :rules="[
              {
                required: false,
                trigger: 'change',
                message: '请选择关系',
              },
            ]"
          >
            <el-select v-model="formState.callUserType" placeholder="请选择" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffFamilyTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.emergency-info-box {
  background-color: #fff;
  .box-btn {
    display: flex;
    justify-content: flex-end;
    padding-right: 2px;
    padding-bottom: 10px;
  }
  :deep(.el-form-item) {
    margin-bottom: 0 !important;
  }
  // 已回显的数据也是高亮展示
  :deep(.el-radio__input.is-disabled.is-checked .el-radio__inner) {
    border-color: #409eff !important;
    background-color: #409eff !important;
  }
  // 已回显的数据也是高亮展示
  :deep(.el-radio__input.is-disabled + span.el-radio__label) {
    color: #409eff !important;
  }

  // 已回显的数据也是高亮展示
  :deep(.el-input.is-disabled .el-input__inner) {
    color: #606266 !important;
    -webkit-text-fill-color: inherit !important;
  }
}
</style>
