<!--
 * @Description: 银行卡
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-24 14:03:59
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 13:24:22
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
const { editArchivesState, initEnums, enumMap, requestArchivesBankCard, requestUpdateBankCard, requestBankBranchList } =
  useEditArchivesStore()

const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.BankCardForm>({
  id: null,
  // 开户行id
  bankId: null,
  // 开户支行
  bankBranchId: null,
  // 银行卡号
  bankNo: null,
  // 收款人
  bankPayeeName: null,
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
      await requestUpdateBankCard(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesBankCard(id)
  Object.assign(formState, result)
}

// 根据银行id获取银行支行
watch(
  () => formState.bankId,
  (nVal) => {
    if (nVal) {
      requestBankBranchList(nVal)
    }
  }
)

const init = async () => {
  await initEnums()
  // 根据路由id请求数据信息
  if (route.params.id) {
    mergeFormData(`${route.params.id}`)
  }
}
init()
</script>

<template>
  <div class="bank-card-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="开户行" min-width="120px" label-class-name="required-field">
          <el-form-item
            prop="bankId"
            :rules="[
              {
                required: true,
                trigger: 'change',
                message: '请选择开户行',
              },
            ]"
          >
            <el-select v-model="formState.bankId" placeholder="请选择户口性质" style="width: 300px">
              <el-option v-for="item in enumMap['BankEnum']" :key="item.code" :label="item.label" :value="item.code" />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="开户支行" min-width="120px" label-class-name="required-field">
          <el-form-item
            prop="bankBranchId"
            :rules="[
              {
                required: true,
                trigger: 'change',
                message: '请选择开户支行',
              },
            ]"
          >
            <el-select v-model="formState.bankBranchId" placeholder="请选择" style="width: 300px">
              <el-option
                v-for="item in editArchivesState.bankBranchEnums"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="银行卡号" min-width="120px" label-class-name="required-field">
          <el-form-item
            prop="bankNo"
            :rules="[
              {
                required: true,
                min: 1,
                max: 50,
                message: '1~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.bankNo" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="收款人" min-width="120px" label-class-name="required-field">
          <el-form-item
            prop="bankPayeeName"
            :rules="[
              {
                required: true,
                min: 2,
                max: 50,
                message: '2~50个字符',
                trigger: 'change',
              },
            ]"
          >
            <el-input v-model="formState.bankPayeeName" placeholder="请填写" style="width: 300px" />
          </el-form-item>
        </el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.bank-card-info-box {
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
