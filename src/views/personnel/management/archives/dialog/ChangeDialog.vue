<!--
 * @Description: 人事变动
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-25 15:57:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-13 08:56:59
-->
<script setup lang="ts">
import DeptSearch from '@/components/linkage/DeptSearch.vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { FormInstance, FormRules } from 'element-plus'
import type * as ArchivesType from '../types'
import { useArchivesStore } from '@/views/personnel/management/archives/store/archivesStore'
import { isLoading as loading } from '@/utils/http'
import { getTreeNodePath } from '@/utils/utils'
import { getArchivesUserInfo, saveChange, searchChange } from '@/api/personnel'

const emits = defineEmits(['close', 'submit'])
const { enumMap, closeChangeDialog } = useArchivesStore()
const props = defineProps({
  id: {
    type: String,
    required: true,
  },
})
const ruleFormRef = ref<FormInstance>()
const formState = reactive<ArchivesType.ChangeForm>({
  id: null,
  userId: null,
  userTenureStatus: null,
  userName: '',
  changeType: null,
  recruitType: null,
  changeReason: '',
  userJobs: [] as ArchivesType.UserJobs[],
  userRoleIds: [],
  dataPermIds: [],
  // 员工介绍
  introducerIds: [],
  introducerId: null,
  // 变动部门
  changeAfters: [],
  changeAfter: null,
  userCode: null,
  userNick: null,
  deptName: null,
})

// 人员变动类型列表
const userChangeTypeEnum = ref<typeof enumMap['UserChangeTypeEnum']>([])

const submitForm = async (formEl: FormInstance | undefined) => {
  if (!formEl) return
  await formEl.validate(async (valid) => {
    if (valid) {
      // 变动类型为职务的时候，需要校验职务为必填信息
      if (formState.changeType === 4 && !validateUserJobs(formState.userJobs)) {
        ElMessage.error('请选择职务信息!')
        return false
      }
      await saveChange(formState)
      emits('submit')
    }
  })
}

const validateUserJobs = (userJobs = []) => {
  let flag = true
  if (userJobs.length === 0) flag = false
  if (userJobs.some((v) => (!v.jobType && v.jobType !== 0) || !v.id)) flag = false
  return flag
}

/**
 * @description: 变动类型改变时查询变动接口
 * @param {*} e
 * @return {*}
 */
const handleAfterChange = async (e) => {
  const res = await searchChange(props.id, e)
  // 数据源返回的 changeType 的当前的人员的 changeType 所以需要用本地状态覆盖一下保证本地选择的changeType为正确的
  res.data.changeType = formState.changeType
  Object.assign(formState, res.data)
}

// 职务相关
const handleAddJob = () => {
  formState.userJobs
    ? formState.userJobs.push({ id: null, jobType: null, jobName: null })
    : (formState.userJobs = [{ id: null, jobType: null, jobName: null }])
}

const handleClearJob = () => {
  formState.userJobs = []
}

const handleDeleteJob = (index) => {
  formState.userJobs.splice(index, 1)
}

// 根据职务变动职务名称
const handleChangeUserJob = (filed, row, index) => {
  if (filed === 'id') {
    const find = enumMap['JobEnum'].find((v) => v.code === row.id)
    const findJobName = find?.label
    if (findJobName) {
      formState.userJobs[index] = {
        id: row.id,
        jobType: row.jobType,
        jobName: findJobName,
      }
    }
  }
}

// 变动类型为入职，渠道为转介绍时，回显介绍人信息
const handlePeopleSearchReady = (tree) => {
  const path = getTreeNodePath(tree, formState.introducerId, 'id')
  formState.introducerIds = path
}

watchEffect(async () => {
  if (props.id) {
    const res = await getArchivesUserInfo(props.id)
    console.log('🚀 ~ file: ChangeDialog.vue:102 ~ res', res)
    formState.id = res.data?.id
    formState.userName = res.data?.userName
    formState.userCode = res.data?.userCode
    formState.userNick = res.data?.userNick
    formState.deptName = res.data?.deptName

    // 根据人员当前状态 处理变动状态列表展示
    switch (res.data?.userTenureStatus) {
      // 未入职：仅入职可见;如果招聘渠道是转介绍还需要回显转介绍人
      case 0: {
        userChangeTypeEnum.value = enumMap['UserChangeTypeEnum'].filter((i) => i.code === 0)
        // 设置变动类型为入职
        formState.changeType = 0

        // 招聘渠道为转介绍
        formState.recruitType = res.data?.recruitType

        // 转介绍人id
        formState.introducerId = res.data?.introducerId

        // 用户id
        formState.userId = res.data?.userId
        break
      }
      // 待入职: 仅入职可见
      case 1:
        userChangeTypeEnum.value = enumMap['UserChangeTypeEnum'].filter((i) => i.code === 0)
        break
      // 在职：除入职,复职都可见
      case 2:
        userChangeTypeEnum.value = enumMap['UserChangeTypeEnum'].filter((i) => i.code !== 2 && i.code !== 0)
        break
      // 已离职：仅复职可见
      case 4:
        userChangeTypeEnum.value = enumMap['UserChangeTypeEnum'].filter((i) => i.code === 2)
        break
      // 请假中-销假
      case 6:
        userChangeTypeEnum.value = enumMap['UserChangeTypeEnum'].filter((i) => i.code === 7)
        break
      default:
        break
    }
  }
})

watch(
  () => formState.introducerIds,
  (nVal) => {
    formState.introducerId = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  }
)

// 变动-部门id
watch(
  () => formState.changeAfters,
  (nVal) => {
    formState.changeAfter = nVal?.length > 0 ? nVal[nVal?.length - 1] : null
  }
)
</script>

<template>
  <div v-loading="loading">
    <el-dialog
      :model-value="true"
      draggable
      width="888px"
      title="人员变动"
      :close-on-click-modal="false"
      :close-on-press-escape="false"
      :before-close="
        () => {
          closeChangeDialog(emits)
        }
      "
    >
      <el-form ref="ruleFormRef" status-icon label-width="110px" class="jy-form" :model="formState">
        <div class="jy-flex-row">
          <el-form-item label="员工编码" style="width: 50%">{{ formState.userCode }}</el-form-item>
          <el-form-item label="员工姓名" style="width: 50%"
            >{{ formState.userNick }} {{ formState.deptName }}</el-form-item
          >
        </div>

        <el-form-item
          label="变动类型"
          prop="changeType"
          :rules="{
            required: true,
            message: '请选择变动类型',
            trigger: 'change',
          }"
        >
          <el-select
            v-model="formState.changeType"
            placeholder="请选择"
            style="width: 300px"
            @change="handleAfterChange"
          >
            <el-option v-for="item in userChangeTypeEnum" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
        <!-- 变动类型： 部门 -->
        <div v-if="formState.changeType === 3" class="jy-flex-row">
          <el-form-item label="变 动 前" style="width: 50%">{{ formState.changeFront }}</el-form-item>
          <el-form-item
            label="变 动 后"
            style="width: 50%"
            prop="changeAfters"
            :rules="{
              required: true,
              message: '请选择部门',
              trigger: 'change',
            }"
          >
            <DeptSearch v-model="formState.changeAfters" :check-strictly="true" />
          </el-form-item>
        </div>

        <!-- 变动类型： 入职 / 复职 -->
        <div v-if="formState.changeType === 0 || formState.changeType === 2" class="jy-flex-row">
          <el-form-item
            label="招聘渠道"
            prop="recruitType"
            :rules="{
              required: true,
              message: '请选择招聘渠道',
              trigger: 'change',
            }"
            style="width: 50%"
          >
            <el-select v-model="formState.recruitType" placeholder="请选择招聘渠道" style="width: 300px">
              <el-option
                v-for="item in enumMap['RecruitTypeEnum']"
                :key="item.code"
                :label="item.label"
                :value="item.code"
              />
            </el-select>
          </el-form-item>
          <!-- 员工介绍 -->
          <el-form-item
            v-if="formState.recruitType === 10002"
            :rules="{
              required: true,
              message: '请选择转介绍人',
              trigger: 'change',
            }"
            label="转介绍人"
            prop="introducerIds"
            style="width: 50%"
          >
            <PeopleSearch v-model="formState.introducerIds" @ready="handlePeopleSearchReady" />
          </el-form-item>
        </div>

        <!-- 变动类型： 工资 -->
        <div v-if="formState.changeType === 9" class="jy-flex-row">
          <el-form-item label="变 动 前" style="width: 50%">{{ formState.changeFront }}元/月</el-form-item>
          <el-form-item
            label="变 动 后"
            prop="changeAfter"
            style="width: 50%"
            :rules="{
              required: true,
              message: '请选输入基本工资',
              trigger: 'blur',
            }"
          >
            <el-input v-model="formState.changeAfter">
              <template #append> 元/月 </template>
            </el-input>
          </el-form-item>
        </div>

        <el-form-item label="变动原因" prop="changeReason">
          <el-input v-model="formState.changeReason" :rows="4" type="textarea" placeholder="多行输入" />
        </el-form-item>
        <!-- 变动类型： 职务 -->
        <template v-if="formState.changeType === 4">
          <el-form-item label="职务信息">
            <el-button size="small" type="primary" @click="handleAddJob">新增职务</el-button>
            <el-button size="small" type="danger" @click="handleClearJob">清空</el-button>
          </el-form-item>
          <el-form-item>
            <el-table :data="formState.userJobs" stripe style="width: 100%">
              <el-table-column label="职务类型" min-width="100">
                <template #default="{ row, $index }">
                  <el-select
                    v-model="row.jobType"
                    placeholder="请选择职务类型"
                    class="jy-el-select"
                    @change="handleChangeUserJob('jobType', row, $index)"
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
              <el-table-column label="职务" min-width="120">
                <template #default="{ row, $index }">
                  <el-select
                    v-model="row.id"
                    placeholder="请选择职务"
                    class="jy-el-select"
                    @change="handleChangeUserJob('id', row, $index)"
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
                  <el-button link type="primary" @click="handleDeleteJob($index)">删除</el-button>
                </template>
              </el-table-column>
            </el-table>
          </el-form-item>
        </template>
        <!-- 变动类型： 角色 -->
        <el-form-item
          v-if="formState.changeType === 5"
          label="角色授权"
          prop="userRoleIds"
          style="align-items: flex-start; width: 100%"
        >
          <el-select v-model="formState.userRoleIds" multiple placeholder="请选择角色授权" class="jy-el-select">
            <el-option v-for="item in enumMap['RoleEnum']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
        <!-- 变动类型： 数据 -->
        <el-form-item v-if="formState.changeType === 8" label="数据授权" prop="dataPermIds">
          <el-select v-model="formState.dataPermIds" multiple placeholder="请选择数据授权" class="jy-el-select">
            <el-option v-for="item in enumMap['PermEnum']" :key="item.code" :label="item.label" :value="item.code" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <span class="dialog-footer">
          <el-button @click="closeChangeDialog(emits)">取消</el-button>
          <el-button :loading="loading" type="primary" @click="submitForm(ruleFormRef)">确定</el-button>
        </span>
      </template>
    </el-dialog>
  </div>
</template>

<style lang="scss" scoped></style>
