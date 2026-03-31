<!--
 * @Description: 工作信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-23 13:03:14
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 13:25:10
-->
<script setup lang="ts">
import { useRoute } from 'vue-router'
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import type * as ArchivesType from '../types'
import { useEditArchivesStore } from '@/views/personnel/management/archives/store/editArchivesStore'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import { getTreeNodePath } from '@/utils/utils'

const { initEnums, enumMap, requestArchivesJobInfo, requestUpdateJobInfo } = useEditArchivesStore()
const route = useRoute()
const isEditing = ref(false)
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.JobInfoForm>({
  // 是否是管理员
  isAdmin: false,
  // 招聘渠道、介绍人是否可编辑
  isEditChannel: false,
  // 用户id
  userId: null,
  staffId: null,
  // 员工编号
  userCode: null,
  // 员工状态
  userTenureStatusName: null,
  // 部门
  deptName: null,
  // 职务
  jobNames: [] as ArchivesType.UserJobs[],
  // 角色
  roleNames: null,
  // 基本工资
  basicSalary: null,
  // 招聘渠道
  recruitType: null,
  // 介绍人
  introducerUserIds: [],
  introducerUserId: null,
  introducerUserName: null,
  // 首次入职日期
  firstEntryDate: null,
  // 入职(复职)日期
  entryDate: null,
  // 试用期
  probationType: null,
  // 转正日期
  becameDate: null,
  // 员工类型
  userType: null,
  // 直属主管
  leaderUserIds: [],
  leaderUserId: null,
  leaderUserName: null,
  // 工龄
  userAge: null,
  // 员工积分
  userPoints: null,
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
      await requestUpdateJobInfo(`${route.params.id}`, formState)
      isEditing.value = !isEditing.value
      ElMessage.success('操作成功!')
      mergeFormData(`${route.params.id}`)
    }
  })
}

// 介绍人回显
const handleIntroducerUserReady = (tree) => {
  const treePath = getTreeNodePath(tree, formState.introducerUserId, 'id')
  formState.introducerUserIds = treePath
}

// 直属主管回显
const handleLeaderUserReady = (tree) => {
  const treePath = getTreeNodePath(tree, formState.leaderUserId, 'id')
  formState.leaderUserIds = treePath
}

// 介绍人
watch(
  () => formState.introducerUserIds,
  (nVal) => {
    formState.introducerUserId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  }
)

// 直属主管
watch(
  () => formState.leaderUserIds,
  (nVal) => {
    formState.leaderUserId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  }
)

const mergeFormData = async (id: string) => {
  const result = await requestArchivesJobInfo(id)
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
  <div class="job-info-box">
    <div class="box-btn">
      <el-button v-if="!isEditing" type="danger" @click="handleEdit">编辑</el-button>
      <el-button v-if="isEditing" @click="handleCancel">取消</el-button>
      <el-button v-if="isEditing" type="primary" @click="submitForm(ruleFormRef)">保存</el-button>
    </div>
    <el-form ref="ruleFormRef" status-icon label-width="0px" class="jy-form" :model="formState" :disabled="!isEditing">
      <el-descriptions direction="horizontal" :column="2" border>
        <el-descriptions-item label="员工编号" min-width="120px">{{ formState.userCode || '-' }}</el-descriptions-item>
        <el-descriptions-item label="员工状态" min-width="120px">{{
          formState.userTenureStatusName || '-'
        }}</el-descriptions-item>
        <el-descriptions-item label="部门" min-width="120px">{{ formState.deptName || '-' }}</el-descriptions-item>
        <el-descriptions-item label="职务" min-width="120px">{{ formState.jobNames }}</el-descriptions-item>
        <el-descriptions-item label="角色" min-width="120px">{{ formState.roleNames || '-' }}</el-descriptions-item>
        <!-- 仅管理员可编辑 后端处理-->
        <el-descriptions-item label="基本工资">
          <el-form-item
            prop="basicSalary"
            :rules="[
              {
                required: false,
                message: '请输入基本工资',
                trigger: 'blur',
              },
            ]"
          >
            <el-input
              v-model="formState.basicSalary"
              v-number
              placeholder="请输入基本工资"
              style="width: 300px"
              :disabled="!formState.isAdmin"
            >
              <template #append>元/月</template>
            </el-input>
          </el-form-item>
        </el-descriptions-item>
        <!-- 根据入职状态来判断是否可编辑 -->
        <el-descriptions-item label="招聘渠道" min-width="120px" label-class-name="required-field">
          <el-form-item
            prop="recruitType"
            :rules="[
              {
                required: true,
                message: '请选择招聘渠道',
                trigger: 'change',
              },
            ]"
          >
            <el-select
              v-model="formState.recruitType"
              placeholder="请选择招聘渠道"
              style="width: 300px"
              :disabled="!formState.isEditChannel"
            >
              <el-option
                v-for="item in enumMap['RecruitTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <!-- 根据入职状态来判断是否可编辑 -->
        <el-descriptions-item v-if="formState.recruitType === 10002" label="介绍人" min-width="120px">
          <el-form-item
            prop="introducerUserIds"
            :rules="[
              {
                required: true,
                message: '请选择',
                trigger: 'change',
              },
            ]"
          >
            <PeopleSearch
              v-model="formState.introducerUserIds"
              :disabled="!formState.isEditChannel"
              input-width="300px"
              @ready="handleIntroducerUserReady"
            />
          </el-form-item>
        </el-descriptions-item>
        <!-- 仅管理员可编辑 -->
        <el-descriptions-item label="首次入职日期">
          <el-form-item
            prop="firstEntryDate"
            :rules="[
              {
                required: false,
                message: '请选择首次入职日期',
                trigger: 'change',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.firstEntryDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择首次入职日期"
              :disabled="!formState.isAdmin"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="入职(复职)日期">
          <el-form-item
            prop="entryDate"
            :rules="[
              {
                required: false,
                message: '请选择入职(复职)日期',
                trigger: 'change',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.entryDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择入职(复职)日期"
              style="width: 300px"
              disabled
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="试用期" min-width="120px">
          <el-form-item
            prop="probationType"
            :rules="[
              {
                required: false,
                message: '请选择试用期',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.probationType" placeholder="请选择试用期" style="width: 300px">
              <el-option
                v-for="item in enumMap['probation_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="转正日期" min-width="120px">
          <el-form-item
            prop="becameDate"
            :rules="[
              {
                required: false,
                message: '请选择转正日期',
                trigger: 'blur',
              },
            ]"
          >
            <el-date-picker
              v-model="formState.becameDate"
              format="YYYY/MM/DD"
              value-format="YYYY-MM-DD"
              type="date"
              placeholder="请选择转正日期"
              style="width: 300px"
            />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="员工类型" min-width="120px">
          <el-form-item
            prop="userType"
            :rules="[
              {
                required: false,
                message: '请选择员工类型',
                trigger: 'change',
              },
            ]"
          >
            <el-select v-model="formState.userType" placeholder="请选择员工类型" style="width: 300px">
              <el-option
                v-for="item in enumMap['staff_type']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="直属主管" min-width="120px">
          <el-form-item
            prop="leaderUserIds"
            :rules="[
              {
                required: false,
                message: '请选择直属主管',
                trigger: 'blur',
              },
            ]"
          >
            <PeopleSearch v-model="formState.leaderUserIds" input-width="300px" @ready="handleLeaderUserReady" />
          </el-form-item>
        </el-descriptions-item>
        <el-descriptions-item label="工龄" min-width="120px">{{ formState.userAge || '-' }}</el-descriptions-item>
        <el-descriptions-item label="员工积分" min-width="120px">{{
          formState.userPoints || '-'
        }}</el-descriptions-item>
      </el-descriptions>
    </el-form>
  </div>
</template>

<style lang="scss" scoped>
.job-info-box {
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
  // 重写选择人员下拉框长度
  :deep(.input-box) {
    width: 300px;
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
