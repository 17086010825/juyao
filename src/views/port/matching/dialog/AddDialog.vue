<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 15:33:43
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-29 13:48:48
 * @FilePath: \juyao-platform\src\views\port\matching\dialog\AddDialog.vue
 * @Description: 新增账号
-->
<script lang="ts" setup>
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
const emit = defineEmits(['onCancel'])
const formRef = ref()
const state = reactive({
  visible: true,
  form: {
    name: [],
    deptName: [],
    id: '',
  },
})
const rule = reactive({
  name: { required: true, message: '请选择', trigger: 'blur' },
  deptName: { required: true, message: '请选择', trigger: 'blur' },
  id: { required: true, message: '请填写', trigger: 'blur' },
})

// 人员选择
const peopleChange = (e) => {
  console.log(e, state.form.name)
  state.form.name = e[e.length - 1]
}

// 部门选择
const handleDeptChange = (e) => {
  console.log(e)
  state.form.deptName = e[e.length - 1]
}
const onCancel = () => {
  emit('onCancel')
}
const submitReject = (formRef) => {
  formRef.validate((valid) => {
    if (valid) {
      console.log(123)
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onCancel" title="通过" width="500px">
    <el-form ref="formRef" :model="state.form" label-width="100px" :rules="rule">
      <el-form-item label="人员选择" prop="name">
        <PeopleSearch v-model="state.form.name" />
      </el-form-item>
      <el-form-item label="部门选择" prop="deptName">
        <DeptSearch v-model="state.form.deptName" placeholder="请选择" />
      </el-form-item>
      <el-form-item label="58经纪人ID" prop="id">
        <el-input v-model="state.form.id" placeholder="输入58经纪人ID" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel()">取 消</el-button>
      <el-button type="primary" @click="submitReject(formRef)">确 定</el-button>
    </template>
  </el-dialog>
</template>
