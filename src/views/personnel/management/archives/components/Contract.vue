<!--
 * @Description: 合同信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-23 14:28:56
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-08 14:37:15
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { initEnums, enumMap, requestArchivesContract, requestUpdateContract } = useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.ContractForm>({
  id: null,
  // 合同公司
  contractCompanyName: null,
  // 合同类型
  contractType: null,
  // 现合同起始日期
  contractStartDate: null,
  // 现合同到期日期
  contractEndDate: null,
  // 合同期限
  contractLimit: null,
  // 合同状态
  contractStatus: null,
  // 续签次数
  contractNum: null,
  // 合同文件
  contractFile: [] as ArchivesType.FileType[],
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      await requestUpdateContract(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const handleEdit = () => {
  isEditing.value = !isEditing.value
}

const handleCancel = () => {
  isEditing.value = !isEditing.value
  mergeFormData(`${route.params.id}`)
}

// 文件change回调
const handleUpload = (fileList: ArchivesType.FileType[]) => {
  formState.contractFile = fileList
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesContract(id)
  Object.assign(formState, result)
  if (!formState.contractFile) {
    formState.contractFile = []
  }
  console.log('🚀 ~ file: Contract.vue:69 ~ formState', formState)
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
  <div class="contract-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="合同公司" min-width="120px">
          <el-form-item
            prop="contractCompanyName"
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
            <el-input v-model="formState.contractCompanyName" placeholder="请输入合同签署公司" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="合同类型" min-width="120px">
          <el-form-item
            prop="contractType"
            :rules="[
              {
                required: false,
                message: '请选择合同类型',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.contractType" placeholder="请选择合同类型" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffDealTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="现合同起始日期">
          <el-form-item
            prop="contractStartDate"
            :rules="[
              {
                required: false,
                message: '请选择现合同起始日期',
                trigger: 'change',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.contractStartDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择现合同起始日期"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="现合同到期日期">
          <el-form-item
            prop="contractEndDate"
            :rules="[
              {
                required: false,
                message: '请选择现合同到期日期',
                trigger: 'change',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.contractEndDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择现合同到期日期"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="合同期限">
          <el-form-item
            prop="contractLimit"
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
            <el-input v-model="formState.contractLimit" placeholder="请输入合同期限" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="合同状态" min-width="120px">
          <el-form-item
            prop="contractStatus"
            :rules="[
              {
                required: false,
                message: '请选择合同状态',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.contractStatus" placeholder="请选择合同状态" style="width: 300px">
              <el-option
                v-for="item in enumMap['StaffContractStatusEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="续签次数" min-width="120px">
          <el-form-item
            prop="contractNum"
            :rules="[
              {
                required: false,
                message: '请输入续签次数',
                trigger: 'blur',
              },
            ]"
          >
            <el-input v-model="formState.contractNum" v-number placeholder="请输入续签次数" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="合同文件" min-width="120px">
          <el-form-item
            prop="contractFile"
            :rules="{
              required: false,
              message: '请上传合同文件',
              trigger: 'change',
            }"
          >
            <FileUpload
              accept="application/zip,.rar"
              :file-list="formState.contractFile"
              :limit="1"
              :size="2"
              :multiple="false"
              :disabled="!isEditing"
              file-width="300px"
              tip="rar/zip类型,2M以内"
              @upload="handleUpload"
            />
          </el-form-item>
        </el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.contract-info-box {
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
