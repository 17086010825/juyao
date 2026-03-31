<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import useRules from '@/hook/useRules'
import useUpload from '@/hook/useUpload'
import useCompany from '@/views/backmanagement/company/hook/useCompany'

const { token, action } = useUpload()
const formRule = useRules()

const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  id: null,
  companyName: null,
  companyCreditCode: null,
  companyLicense: [
    { url: 'http://192.168.0.3/654321/user/2023/04/13/150_150.jpg' },
  ],
  companyCity: null,
  companySuffix: null,
  companyExpireDate: null,
  companyCount: null,
  companyContact: null,
  companyPhone: null,
  rectangleCompanyLogo: [],
  squareCompanyLogo: [],
})
const { init, submitForm, handleCancelUpdate, handleEdit } = useCompany(
  formState,
  isEditing,
)

onMounted(() => {
  init()
})
</script>

<template>
  <div>
    <el-card class="box-card">
      <template #header>
        <div class="card-header">
          <span class="card-header-title">企业信息</span>
        </div>
      </template>
      <div class="content-box">
        <div class="left-box">
          <el-form
            ref="ruleFormRef"
            status-icon
            label-width="200px"
            class="jy-form"
            :model="formState"
          >
            <el-form-item label="商户名称">
              {{ formState.companyName }}
            </el-form-item>
            <el-form-item label="营业执照">
              <div>
                <div>{{ formState.companyCreditCode }}</div>
                <ImageViewer
                  :height="80"
                  :width="140"
                  :img-list="formState.companyLicense"
                />
              </div>
            </el-form-item>
            <el-form-item label="所在城市">
              {{ formState.companyCity }}
            </el-form-item>
            <el-form-item label="登录后缀">
              {{ formState.companySuffix }}
            </el-form-item>
            <el-form-item label="有效期至">
              {{ formState.companyExpireDate }}
            </el-form-item>
            <el-form-item label="员工数量">
              {{ formState.companyCount }}
            </el-form-item>
            <el-form-item
              label="联系人"
              prop="companyContact"
              :rules="[
                {
                  required: true,
                  message: '请输入联系人',
                  trigger: 'blur',
                },
                {
                  min: 1,
                  max: 10,
                  message: '最多只能输入10个字符',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model="formState.companyContact"
                placeholder="请输入联系人"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item
              label="联系电话"
              prop="companyPhone"
              :rules="formRule.telRule({ required: true })"
            >
              <el-input
                v-model="formState.companyPhone"
                placeholder="请输入联系电话"
                style="width: 200px"
              />
            </el-form-item>
            <el-form-item
              label="矩形logo"
              prop="rectangleCompanyLogo"
              :rules="{
                required: true,
                message: '矩形logo',
                trigger: 'change',
              }"
            >
              <ImageUpload
                file-type="user"
                :disabled="!isEditing"
                :action="action"
                :token="token"
                :img-list="formState.rectangleCompanyLogo"
                :width="140"
                :height="120"
                :limit-width="210"
                :limit-height="52"
                :max-size="200"
                max-size-unit="Kb"
                :max="1"
              />
            </el-form-item>
            <el-form-item
              label="方形logo"
              prop="squareCompanyLogo"
              :rules="{
                required: true,
                message: '方形logo',
                trigger: 'change',
              }"
            >
              <ImageUpload
                file-type="user"
                :disabled="!isEditing"
                :action="action"
                :token="token"
                :img-list="formState.squareCompanyLogo"
                :width="140"
                :height="120"
                :limit-width="210"
                :limit-height="52"
                :max-size="200"
                max-size-unit="Kb"
                :max="1"
              />
            </el-form-item>
          </el-form>
        </div>
        <div class="right-box">
          <div v-if="isEditing">
            <el-button class="button" type="default" @click="handleCancelUpdate"
              >取消</el-button
            >
            <el-button
              class="button"
              type="danger"
              @click="submitForm(ruleFormRef)"
              >保存</el-button
            >
          </div>
          <div v-else>
            <el-button class="button" type="danger" @click="handleEdit"
              >编辑</el-button
            >
          </div>
        </div>
      </div>
    </el-card>
  </div>
</template>

<style lang="scss" scoped>
.card-header {
  .card-header-title {
    font-size: 16px;
  }
}
.content-box {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;

  .right-box {
    display: flex;
  }
}
</style>
