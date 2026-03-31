<!--
 * @Description: 工作经历
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-23 15:29:39
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-06 15:20:31
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { checkTel } from '@/utils/form'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { initEnums, enumMap, requestArchivesExperience, requestUpdateExperience } = useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.ExperienceForm>({
  // 开始日期
  workStartDate: null,
  // 企业名称
  workCompanyName: null,
  // 结束日期
  workEndDate: null,
  // 主要工作
  workNote: null,
  // 证明人
  workWitnessName: null,
  // 证明人电话
  workWitnessTel: null,
  // 工龄
  workAge: null,
  // 职务描述
  workJobNote: null,
  // 离职原因
  workLeavingNote: null,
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
      await requestUpdateExperience(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesExperience(id)
  Object.assign(formState, result)
}

const init = () => {
  initEnums()
  if (route.params.id) {
    mergeFormData(`${route.params.id}`)
  }
}
init()
</script>

<template>
  <div class="experience-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="开始日期" min-width="120px">
          <el-form-item
            prop="workStartDate"
            :rules="[
              {
                required: false,
                trigger: 'blur',
                message: '请选择开始日期',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.workStartDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择开始日期"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="企业名称" min-width="120px">
          <el-form-item
            prop="workCompanyName"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workCompanyName" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="结束日期" min-width="120px">
          <el-form-item
            prop="workEndDate"
            :rules="[
              {
                required: false,
                trigger: 'blur',
                message: '请选择结束日期',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.workEndDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择结束日期"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="主要工作" min-width="120px">
          <el-form-item
            prop="workNote"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workNote" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="证明人" min-width="120px">
          <el-form-item
            prop="workWitnessName"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workWitnessName" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="证明人电话" min-width="120px">
          <el-form-item
            prop="workWitnessTel"
            :rules="[
              {
                required: false,
                validator: checkTel,
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workWitnessTel" placeholder="请输入证明人电话" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="工龄" min-width="120px">
          <el-form-item
            prop="workAge"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workAge" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="职务描述" min-width="120px">
          <el-form-item
            prop="workJobNote"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.workJobNote" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="离职原因" min-width="120px" :span="3">
          <el-form-item
            prop="workLeavingNote"
            :rules="[
              {
                required: false,
                min: 5,
                max: 255,
                trigger: 'change',
                message: '5~255个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.workLeavingNote"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 4 }"
              show-word-limit
              maxlength="255"
              placeholder="请输入备注"
              style="width: 100%"
            />
          </el-form-item>
        </el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.experience-info-box {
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
  // 去除image-upload的下边距
  :deep(.jy-image-upload-wrapper .upload-wrap) {
    margin: 0;
  }
}
</style>
