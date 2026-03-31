<!--
 * @Description: 个人信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-21 14:50:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 09:48:54
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { checkIdCard, checkTelRequired } from '@/utils/form'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
import useUpload from '@/hook/useUpload'

const { initEnums, enumMap, requestArchivesPersonal, requestUpdatePersonal } =
  useEditArchivesStore()
const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const { token, action } = useUpload()
const formState = reactive<ArchivesType.PersonalForm>({
  // 员工id
  userId: null,
  // 员工名称
  userNick: null,
  // 性别
  userSex: 2,
  // 证件名称
  staffCardName: null,
  // 出生日期
  staffBirthday: null,
  // 身份证号
  idCard: null,
  // 手机号码
  userPhone: null,
  // 证件地址
  staffCardAddress: null,
  // 现居住地址
  staffCurrentAddress: null,
  // 户口性质
  staffRegisterType: null,
  // 籍贯
  staffNative: null,
  // 血型
  staffBloodType: null,
  // 婚姻状况
  staffMaritalStatus: null,
  // 政治面貌
  staffPoliticalOutlook: null,
  // 最高学历
  education: null,
  // 民族
  staffNation: null,
  // 钉钉
  nailCode: null,
  // 微信
  weChatCode: null,
  // 备注
  remarks: null,
  // 头像
  avatar: null,
  imgList: [],
  // 版本号
  version: null,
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
      await requestUpdatePersonal(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

const handleUpload = (imgList: string[]) => {
  formState.imgList = imgList
  formState.avatar = imgList[0]
}

const mergeFormData = async (id: string) => {
  const result = await requestArchivesPersonal(id)
  Object.assign(formState, result)
  if (result.avatar) formState.imgList = [result.avatar]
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
  <div class="personal-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit"
        >编辑</el-button
      >
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button
        v-if="isEditing"
        type="primary"
        @click="submitForm(ruleFormRef)"
        >保存</el-button
      >
    </div>
    <el-form
      ref="ruleFormRef"
      status-icon
      label-width="0px"
      class="jy-form"
      :model="formState"
      :disabled="!isEditing"
    >
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="头像" min-width="120px" :span="2">
          <el-form-item
            prop="imgList"
            :rules="{
              required: false,
              message: '请上传头像',
              trigger: 'change',
            }"
          >
            <ImageUpload
              file-type="user"
              :disabled="!isEditing"
              :action="action"
              :token="token"
              :img-list="formState.imgList"
              :width="140"
              :height="120"
              :limit-width="150"
              :limit-height="150"
              :max-size="200"
              max-size-unit="Kb"
              :max="1"
              @upload="handleUpload"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item
          label="员工姓名"
          min-width="120px"
          label-class-name="required-field"
        >
          <el-form-item
            prop="userNick"
            :rules="[
              {
                required: true,
                message: '请输入用户名',
                trigger: 'blur',
              },
              {
                min: 2,
                max: 50,
                trigger: 'change',
                message: '2~50个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.userNick"
              placeholder="请输入用户名"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item
          label="性别"
          min-width="120px"
          label-class-name="required-field"
        >
          <el-form-item
            prop="userSex"
            :rules="[
              {
                required: true,
                message: '请选择性别',
                trigger: 'change',
              },
            ]"
          >
            <el-radio-group v-model="formState.userSex">
              <el-radio :label="1">女</el-radio>
              <el-radio :label="2">男</el-radio>
            </el-radio-group>
          </el-form-item>
        </el-descriptions-item>

        <el-descriptions-item
          label="身份证"
          min-width="120px"
          label-class-name="required-field"
        >
          <el-form-item
            prop="idCard"
            :rules="[
              {
                required: true,
                message: '请输入身份证号',
                trigger: 'blur',
              },
              {
                validator: checkIdCard,
                trigger: 'change',
              },
            ]"
          >
            <el-input
              v-model="formState.idCard"
              placeholder="请输入身份证号"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item
          label="手机号码"
          min-width="120px"
          label-class-name="required-field"
        >
          <el-form-item
            prop="userPhone"
            :rules="[
              {
                required: true,
                message: '请输入手机号码',
                trigger: 'blur',
              },
              {
                validator: checkTelRequired,
                trigger: 'change',
              },
            ]"
          >
            <el-input
              v-model="formState.userPhone"
              placeholder="请输入手机号码"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="证件姓名">
          <el-form-item
            prop="staffCardName"
            :rules="[
              {
                required: false,
                min: 2,
                max: 50,
                trigger: 'change',
                message: '2~50个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.staffCardName"
              placeholder="请输入证件姓名"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="出生日期">
          <el-form-item
            prop="staffBirthday"
            :rules="[
              {
                required: false,
                message: '请选择出生日期',
                trigger: 'change',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.staffBirthday"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择出生日期"
              style="width: 300px"
              disabled
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="证件地址" min-width="120px">
          <el-form-item
            prop="staffCardAddress"
            :rules="[
              {
                required: false,
                min: 3,
                max: 255,
                trigger: 'change',
                message: '3~255个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.staffCardAddress"
              placeholder="请输入证件地址"
              style="width: 100%"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="现居住地址" min-width="120px">
          <el-form-item
            prop="staffCurrentAddress"
            :rules="[
              {
                required: false,
                min: 3,
                max: 255,
                trigger: 'change',
                message: '3~255个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.staffCurrentAddress"
              placeholder="请输入现居住地址"
              style="width: 100%"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="户口性质" min-width="120px">
          <el-form-item
            prop="staffRegisterType"
            :rules="[
              {
                required: false,
                message: '请选择户口性质',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.staffRegisterType"
              placeholder="请选择户口性质"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['registered_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="籍贯" min-width="120px">
          <el-form-item
            prop="staffNative"
            :rules="[
              {
                required: false,
                min: 3,
                max: 50,
                trigger: 'change',
                message: '3~50个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.staffNative"
              placeholder="请输入籍贯"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="血型" min-width="120px">
          <el-form-item
            prop="staffBloodType"
            :rules="[
              {
                required: false,
                message: '请选择血型',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.staffBloodType"
              placeholder="请选择血型"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['blood_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="婚姻状况" min-width="120px">
          <el-form-item
            prop="staffMaritalStatus"
            :rules="[
              {
                required: false,
                message: '请选择婚姻状况',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.staffMaritalStatus"
              placeholder="请选择婚姻状况"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['marriage_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="政治面貌" min-width="120px">
          <el-form-item
            prop="staffPoliticalOutlook"
            :rules="[
              {
                required: false,
                message: '请选择政治面貌',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.staffPoliticalOutlook"
              placeholder="请选择政治面貌"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['politics_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="最高学历" min-width="120px">
          <el-form-item
            prop="education"
            :rules="[
              {
                required: false,
                message: '请选择最高学历',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.education"
              placeholder="请选择最高学历"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['WagePercentageQualificationEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="民族" min-width="120px">
          <el-form-item
            prop="staffNation"
            :rules="[
              {
                required: false,
                message: '请选择民族',
                trigger: 'blur',
              },
            ]"
          >
            <el-select
              v-model="formState.staffNation"
              placeholder="请选择民族"
              style="width: 300px"
            >
              <el-option
                v-for="item in enumMap['nation_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="钉钉" min-width="120px" :span="2">
          <el-form-item
            prop="nailCode"
            :rules="[
              {
                required: false,
                min: 3,
                max: 50,
                trigger: 'change',
                message: '3~50个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.nailCode"
              placeholder="请输入钉钉"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="微信" min-width="120px" :span="2">
          <el-form-item
            prop="weChatCode"
            :rules="[
              {
                required: false,
                min: 3,
                max: 50,
                trigger: 'change',
                message: '3~50个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.weChatCode"
              placeholder="请输入微信"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="备注" min-width="120px" :span="3">
          <el-form-item
            prop="remarks"
            :rules="[
              {
                required: false,
                min: 1,
                max: 500,
                trigger: 'change',
                message: '1~500个字符',
              },
            ]"
          >
            <el-input
              v-model="formState.remarks"
              type="textarea"
              :autosize="{ minRows: 2, maxRows: 4 }"
              show-word-limit
              maxlength="500"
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
.personal-info-box {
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
