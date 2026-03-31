<!--
 * @Description: 新增 人员信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-19 11:18:55
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-12 18:04:41
-->
<script setup lang="ts">
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import type * as ArchivesType from './types'
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import { isLoading as loading } from '@/utils/http'
import {
  checkEmail,
  checkIdCard,
  checkTelRequired,
  checkUserName,
} from '@/utils/form'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'

const { enumMap, requestSaveArchives } = useArchivesStore()

const props = defineProps({
  showUserStatus: {
    type: Boolean,
    default: false,
  },
  // 简历id
  resumeId: {
    type: String,
    default: '',
  },
})

const emit = defineEmits(['onCancel', 'biographical'])

const ruleFormRef = ref<FormInstance>()
const formState = reactive({
  userName: null,
  userNick: null,
  userSex: 2,
  idCard: null,
  userPhone: null,
  userEmail: null,
  deptIds: [],
  deptId: null,
  recruitType: null,
  introducerUserIds: [],
  introducerUserId: null,
  introducerUserName: null,
  userStatus: 0,
  entryDate: null,
  basicSalary: null,
  needType: [] as string[],
  userJobs: [] as ArchivesType.UserJobs[],
  userRoleIds: [] as string[],
  dataPermIds: [] as string[],
  version: 0,
  userTenureStatus: '', //员工状态
  resumeId: props.resumeId, //简历id
})

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate((valid) => {
    if (valid) {
      if (formState.userJobs.some((v) => v.id === null || v.jobType === null)) {
        ElMessage.error('请填写完整的职务信息!')
        return
      }
      requestSaveArchives(formState)
      emit('biographical')
    }
  })
}

const handleDeptChange = (record: string[]) => {
  formState.deptId = record[record.length - 1]
}

const handleDeleteJob = (index) => {
  formState.userJobs.splice(index, 1)
}

const handleAddJob = () => {
  formState.userJobs.push({ id: null, jobType: null, jobName: null })
}

const handleClearJob = () => {
  formState.userJobs = []
}

const onCancel = () => {
  emit('onCancel')
}

watch(
  () => formState.introducerUserIds,
  (nVal) => {
    formState.introducerUserId =
      nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  },
)
watch(
  () => formState.deptIds,
  (nVal) => {
    formState.deptId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
    console.log('🚀 ~ file: ArchivesDialog.vue:84 ~ formState', formState)
  },
)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="960px"
      title="新增用户"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="onCancel"
    >
      <el-form
        ref="ruleFormRef"
        status-icon
        label-width="110px"
        class="jy-form"
        :model="formState"
      >
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="用户名"
              prop="userName"
              :rules="[
                {
                  required: true,
                  message: '请输入用户名',
                  trigger: 'blur',
                },
                {
                  min: 6,
                  max: 50,
                  trigger: 'change',
                  validator: checkUserName,
                },
              ]"
            >
              <el-input
                v-model="formState.userName"
                placeholder="请输入权限名称"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="员工姓名"
              prop="userNick"
              :rules="[
                {
                  required: true,
                  message: '请输入员工姓名',
                  trigger: 'blur',
                },
                {
                  min: 2,
                  max: 50,
                  trigger: 'change',
                  message: '2-50个 字符之间',
                },
              ]"
            >
              <el-input
                v-model="formState.userNick"
                placeholder="请输入员工姓名"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="性别"
              prop="userSex"
              :rules="[
                {
                  required: true,
                  message: '请选择性别',
                  trigger: 'blur',
                },
              ]"
            >
              <el-radio-group v-model="formState.userSex">
                <el-radio :label="2">男</el-radio>
                <el-radio :label="1">女</el-radio>
              </el-radio-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="身份证号"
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
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="手机号码"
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
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="邮箱"
              prop="userEmail"
              :rules="[
                {
                  required: false,
                  validator: checkEmail,
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model="formState.userEmail"
                placeholder="请输入邮箱"
              />
            </el-form-item>
          </el-col>
        </el-row>

        <el-row>
          <el-col :span="8">
            <el-form-item
              label="部门"
              prop="deptIds"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <DeptSearch
                ref="deptSearchRef"
                v-model="formState.deptIds"
                check-strictly
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="招聘渠道"
              prop="recruitType"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.recruitType"
                placeholder="请选择招聘渠道"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['RecruitTypeEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8" v-if="showUserStatus">
            <!-- TODO:新增字段 -->
            <el-form-item
              label="员工状态"
              prop="userTenureStatus"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.userTenureStatus"
                placeholder="请选择员工状态"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['UserTenureEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- 招聘渠道为员工介绍时展示 -->
          <el-col v-if="formState.recruitType === 10002" :span="8">
            <el-form-item
              label="转介绍人"
              prop="introducerUserIds"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <PeopleSearch v-model="formState.introducerUserIds" />
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="8">
            <el-form-item
              label="用户状态"
              prop="userStatus"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <el-select
                v-model="formState.userStatus"
                placeholder="请选择用户状态"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['UserStatusEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="入职日期"
              prop="entryDate"
              :rules="[
                {
                  required: true,
                  message: '请选择',
                  trigger: 'change',
                },
              ]"
            >
              <el-date-picker
                v-model="formState.entryDate"
                format="YYYY/MM/DD"
                value-format="YYYY-MM-DD"
                type="date"
                placeholder="请选择入职日期"
              />
            </el-form-item>
          </el-col>
          <el-col :span="8">
            <el-form-item
              label="基础工资"
              prop="basicSalary"
              :rules="[
                {
                  required: true,
                  message: '请输入基础工资',
                  trigger: 'change',
                },
              ]"
            >
              <el-input
                v-model="formState.basicSalary"
                v-number
                placeholder="请输入基础工资"
              >
                <template #append>元/月</template>
              </el-input>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item
              label="授权类型"
              prop="needType"
              :rules="[
                {
                  required: true,
                  message: '请至少选择一项需求类型',
                  trigger: 'change',
                },
              ]"
            >
              <el-checkbox-group v-model="formState.needType">
                <el-checkbox
                  v-for="item in enumMap['NeedTypeEnum']"
                  :key="item.code"
                  :label="item.code"
                  >{{ item.label }}</el-checkbox
                >
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
        <el-row>
          <el-col :span="24">
            <el-form-item label="职务信息" prop="userJobs">
              <div>
                <el-button size="small" type="primary" @click="handleAddJob"
                  >新增职务</el-button
                >
                <el-button size="small" type="danger" @click="handleClearJob"
                  >清空</el-button
                >
              </div>
              <el-table :data="formState.userJobs" stripe style="width: 100%">
                <el-table-column prop="date" label="职务类型" min-width="100">
                  <template #default="{ row }">
                    <el-select
                      v-model="row.jobType"
                      placeholder="请选择职务类型"
                      class="jy-el-select"
                    >
                      <el-option
                        v-for="item in enumMap['UserJobTypeEnum']"
                        :key="item.code"
                        :label="item.label"
                        :value="item.code"
                      />
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column prop="name" label="职务" min-width="120">
                  <template #default="{ row }">
                    <el-select
                      v-model="row.id"
                      placeholder="请选择职务"
                      class="jy-el-select"
                    >
                      <el-option
                        v-for="item in enumMap['JobEnum']"
                        :key="item.code"
                        :label="item.label"
                        :value="item.code"
                      />
                    </el-select>
                  </template>
                </el-table-column>
                <el-table-column label="操作" min-width="80">
                  <template #default="{ $index }">
                    <el-button
                      link
                      type="primary"
                      @click="handleDeleteJob($index)"
                      >删除</el-button
                    >
                  </template>
                </el-table-column>
              </el-table>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item
              label="角色授权"
              prop="userRoleIds"
              style="align-items: flex-start; width: 100%"
            >
              <el-select
                v-model="formState.userRoleIds"
                multiple
                placeholder="请选择角色授权"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['RoleEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col :span="24">
            <el-form-item label="数据授权" prop="dataPermIds">
              <el-select
                v-model="formState.dataPermIds"
                multiple
                placeholder="请选择数据授权"
                class="jy-el-select"
              >
                <el-option
                  v-for="item in enumMap['PermEnum']"
                  :key="item.code"
                  :label="item.label"
                  :value="item.code"
                />
              </el-select>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="onCancel">取消</el-button>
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

<style lang="scss" scoped></style>
