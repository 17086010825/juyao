<!--
 * @Description: 社保信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-23 15:09:20
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-06 15:10:45
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { initEnums, enumMap, requestArchivesSocial, requestUpdateSocial } = useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.SocialForm>({
  // 个人公积金账号
  providentFundNo: null,
  // 公积金状态
  providentFundStatus: null,
  // 个人社保账号
  insuranceSocialNo: null,
  // 社保账号状态
  insuranceSocialStatus: null,
  // 投保状态
  insuranceStatus: null,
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
      await requestUpdateSocial(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesSocial(id)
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
  <div class="social-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="个人公积金账号" min-width="120px">
          <el-form-item
            prop="providentFundNo"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                trigger: 'change',
                message: '1~50个字符',
              },
            ]"
          >
            <el-input v-model="formState.providentFundNo" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="公积金状态" min-width="120px">
          <el-form-item
            prop="providentFundStatus"
            :rules="[
              {
                required: false,
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.providentFundStatus" placeholder="请选择" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffProvidentFundStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="个人社保账号" min-width="120px">
          <el-form-item
            prop="insuranceSocialNo"
            :rules="[
              {
                required: false,
                min: 1,
                max: 50,
                trigger: 'change',
                message: '1~50个字符',
              },
            ]"
          >
            <el-input v-model="formState.insuranceSocialNo" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="社保账号状态" min-width="120px">
          <el-form-item
            prop="insuranceSocialStatus"
            :rules="[
              {
                required: false,
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.insuranceSocialStatus" placeholder="请选择" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffInsuranceStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="投保状态" min-width="120px">
          <el-form-item
            prop="insuranceStatus"
            :rules="[
              {
                required: false,
                message: '请选择',
                trigger: 'blur',
              },
            ]"
          >
            <el-select v-model="formState.insuranceStatus" placeholder="请选择" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffInsuranceStatusEnum']"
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
.social-info-box {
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

// 描述列表增加必填字段
:deep(.required-field) {
  color: red;
  &:before {
    content: '*';
    color: var(--el-color-danger);
    margin-right: 4px;
  }
}
</style>
