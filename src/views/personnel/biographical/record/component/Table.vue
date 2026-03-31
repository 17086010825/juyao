<script setup lang="ts">
import { PERM } from '@/directives/permission/Perm'
import { ElMessage } from 'element-plus'
import useDialog from '@/hook/useDialog'
import VisitReturn from '@/views/personnel/biographical/resumePool/dialog/VisitReturn.vue'
import EndInterview from '@/views/personnel/biographical/record/dialog/EndInterview.vue'
import useEnum from '@/hook/useEnum'
import { writeFollow, finishInterview } from '@/api/personnel'

const { dialog, openDialog, closeDialog } = useDialog()
const { initEnum, enumMap } = useEnum()

const props = defineProps({
  tableData: {
    type: Array,
    default: () => {
      return []
    },
  },
  maxHeight: String,
})
const emit = defineEmits(['endInterview'])

const onSubmit = (form) => {
  writeFollow(form.resumeId, form).then(() => {
    ElMessage.success('写回访成功')
    dialog['EndInterviewDialog'] = false
  })
}
initEnum()
</script>

<template>
  <el-table :data="tableData" :style="{ height: maxHeight + 'px' }">
    <el-table-column type="index" label="序号" min-width="60" />
    <el-table-column prop="userNick" label="姓名" min-width="100" />
    <el-table-column prop="jobNames" label="应聘岗位" min-width="170" />
    <el-table-column label="面试方式" min-width="150">
      <template #default="{ row }">
        {{
          enumMap['ResumeInterviewEnum']?.find(
            (i) => i.code === row.interviewType,
          )?.label
        }}
      </template>
    </el-table-column>
    <el-table-column prop="interviewDate" label="面试时间" min-width="160" />
    <el-table-column
      prop="interviewDeptName"
      label="面试地点"
      min-width="160"
    />
    <el-table-column prop="interviewUserName" label="面试官" min-width="100" />
    <el-table-column prop="applyVerifyDate" label="薪资" min-width="120">
      <template #default="{ row }">
        {{ row.hopeSalaryMin }}-{{ row.hopeSalaryMax }}
      </template>
    </el-table-column>
    <el-table-column prop="userSex" label="性别" min-width="80" />
    <el-table-column prop="applyVerifyDate" label="学历" min-width="100">
      <template #default="{ row }">
        {{
          enumMap['education_type']?.find((i) => i.code === row.educationType)
            ?.label
        }}
      </template>
    </el-table-column>
    <el-table-column prop="workExperience" label="工作经验" min-width="100" />
    <el-table-column prop="grade" width="80" label="评分">
      <template #default="{ row }">
        <el-rate
          v-model="row.rate"
          disabled
          show-score
          text-color="#ff9900"
          score-template="{value} points"
        />
      </template>
    </el-table-column>
    <el-table-column prop="applyVerifyDate" label="状态" min-width="100">
      <template #default="{ row }">
        {{
          enumMap['ResumeInterviewStatusEnum']?.find(
            (i) => i.code === row.flagPass,
          )?.label
        }}
      </template>
    </el-table-column>
    <el-table-column prop="operateUserName" label="操作人" min-width="100" />
    <el-table-column prop="operateDate" label="操作时间" min-width="160" />
    <el-table-column
      prop="name"
      align="left"
      label="操作"
      min-width="220"
      fixed="right"
    >
      <template #default="{ row }">
        <el-button
          link
          type="primary"
          v-auth="[row.butPcPerm, PERM.edit]"
          @click="
            openDialog('VisitReturnDialog', { id: row.resumeId.toString() })
          "
          >写回访</el-button
        >
        <el-button
          link
          type="primary"
          v-auth="[row.butPcPerm, PERM.pool_finish_interview]"
          @click="
            openDialog('EndInterviewDialog', {
              id: row.id,
              version: row.version,
            })
          "
          @refresh="emit('endInterview')"
          >面试结束</el-button
        >
      </template>
    </el-table-column>
  </el-table>
  <!-- 回访 -->
  <VisitReturn
    v-if="dialog['VisitReturnDialog']"
    :id="dialog.row.id"
    type="takeNotes"
    @on-cancel="closeDialog('VisitReturnDialog')"
    @onSubmit="onSubmit"
  />
  <!-- 面试结束 -->
  <EndInterview
    v-if="dialog['EndInterviewDialog']"
    :id="dialog.row.id"
    :version="dialog.row.version"
    @on-cancel="closeDialog('EndInterviewDialog')"
  />
</template>

<style scoped></style>
