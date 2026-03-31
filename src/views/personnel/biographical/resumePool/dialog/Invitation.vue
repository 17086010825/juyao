<!-- 面试邀请 -->
<script setup lang="ts">
import { ElMessage } from 'element-plus'
import { interview } from '@/api/personnel'
import useEnum from '@/hook/useEnum'
import useAddEdit from '@/views/personnel/biographical/resumePool/hooks/useAddEdit'
const { initEnum, enumMap } = useEnum()
const { getTreeName } = useAddEdit()
const props = defineProps({
  id: String, //简历id
})
const emit = defineEmits(['onCancel', 'refresh'])
const state = reactive({
  visible: true,
  form: {
    interviewType: '',
    interviewDate: '',
    deptIds: [], //面试地点
    interviewDeptId: '', //面试地点（提交）
    interviewDeptName: '', //面试地点名称
    uerIds: [], //面试官
    interviewUserId: '', //面试官id（提交）
    interviewUserName: '', //面试官姓名
    remark: '',
  },
})
const treeList = ref([])
const peopleTreeList = ref([])
const form = ref()
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid) => {
    if (valid) {
      console.log(state.form)
      interview(props.id, state.form).then((res) => {
        ElMessage.success('邀请成功')
        emit('onCancel')
        emit('refresh')
      })
    }
  })
}

// 获取面试地点树
const handelReady = (e) => {
  treeList.value = e
}
// 获取人员树
const peopleHeady = (e) => {
  peopleTreeList.value = e
}

// 面试地点
watch(
  () => state.form.deptIds,
  (nVal) => {
    const len = nVal.length
    state.form.interviewDeptId = nVal[len - 1]
    state.form.interviewDeptName = getTreeName(treeList.value, nVal[len - 1])
  },
)
// 面试官
watch(
  () => state.form.uerIds,
  (nVal) => {
    const len = nVal.length
    state.form.interviewUserId = nVal[len - 1]
    state.form.interviewUserName = getTreeName(
      peopleTreeList.value,
      nVal[len - 1],
    )
  },
)

initEnum()
</script>

<template>
  <el-dialog
    v-model="state.visible"
    title="面试邀请"
    width="600px"
    :before-close="onCancel"
  >
    <el-form ref="form" :model="state.form" label-width="100">
      <el-form-item
        label="面试方式"
        prop="interviewType"
        :rules="[
          { required: true, message: '请选择面试方式', trigger: 'change' },
        ]"
      >
        <el-select
          style="with: 100%"
          v-model="state.form.interviewType"
          placeholder="请选择"
        >
          <el-option
            v-for="item in enumMap['ResumeInterviewEnum']"
            :key="item.code"
            :label="item.label"
            :value="item.code"
          />
        </el-select>
      </el-form-item>
      <el-form-item
        label="面试时间"
        prop="interviewDate"
        :rules="[
          { required: true, message: '请选择面试时间', trigger: 'change' },
        ]"
      >
        <el-date-picker
          style="width: 100%"
          v-model="state.form.interviewDate"
          type="datetime"
          value-format="YYYY-MM-DD hh:mm:ss"
          placeholder="面试时间"
        />
      </el-form-item>
      <el-form-item
        label="面试地点"
        prop="deptIds"
        :rules="[{ required: true, message: '请选择地点', trigger: 'change' }]"
      >
        <DeptSearch
          ref="deptSearchRef"
          v-model="state.form.deptIds"
          checkStrictly
          @ready="handelReady"
        />
      </el-form-item>
      <el-form-item label="面试官">
        <PeopleSearch
          ref="PeopleSearchRef"
          v-model="state.form.uerIds"
          @ready="peopleHeady"
        />
      </el-form-item>
      <el-form-item label="备注">
        <el-input
          v-model="state.form.remark"
          type="textarea"
          placeholder="填写备注"
          maxlength="50"
          show-word-limit
        />
      </el-form-item>
    </el-form>
    <template #footer>
      <span class="dialog-footer">
        <el-button @click="onCancel">取消</el-button>
        <el-button type="primary" @click="onSubmit(form)"> 保存 </el-button>
      </span>
    </template>
  </el-dialog>
</template>

<style scoped></style>
