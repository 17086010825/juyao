<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 14:21:25
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-29 13:50:32
 * @FilePath: \juyao-platform\src\views\port\statistics\dialog\AddDialog.vue
 * @Description: 端口统计-新增（文职权限）
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { detailStatus } from '@/api/port'
import PeopleSearch from '@/components/linkage/PeopleSearch.vue'
import DeptSearch from '@/components/linkage/DeptSearch.vue'
const props = defineProps({
  rejectId: {
    type: [Number, String],
    default: '',
  },
})
const emit = defineEmits(['onCancel', 'getList'])
const state = reactive({
  visible: true,
  form: {
    deptName: [],
    name: [],
    id: '',
    time: '',
    commodity: '',
  },
})
const rule = reactive({
  name: { required: true, message: '请选择', trigger: 'blur' },
  deptName: { required: true, message: '请选择', trigger: 'blur' },
  id: { required: true, message: '请填写', trigger: 'blur' },
  commodity: { required: true, message: '请填写', trigger: 'blur' },
  time: { required: true, message: '请选择', trigger: 'blur' },
})

const rejectRef = ref()

const onCancel = () => {
  emit('onCancel')
}
const submitReject = (rejectRef) => {
  rejectRef.validate((valid) => {
    if (valid) {
      console.log(valid)
      console.log(123)
    }
  })
}
</script>
<template>
  <el-dialog v-model="state.visible" :before-close="onCancel" title="通过" width="500px">
    <el-form ref="rejectRef" :model="state.form" label-width="100px" :rules="rule">
      <el-form-item label="人员选择" prop="name">
        <PeopleSearch v-model="state.form.name" />
      </el-form-item>
      <el-form-item label="部门选择" prop="deptName">
        <DeptSearch v-model="state.form.deptName" placeholder="请选择" />
      </el-form-item>
      <el-form-item label="58经纪人ID" prop="id">
        <el-input v-model="state.form.id" placeholder="输入58经纪人ID" />
      </el-form-item>
      <el-form-item label="58商品名称" prop="commodity">
        <el-input v-model="state.form.commodity" placeholder="输入58商品名称" />
      </el-form-item>
      <el-form-item label="服务时间" prop="time">
        <el-date-picker v-model="state.form.time" type="date" placeholder="选择服务时间" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="onCancel()">取 消</el-button>
      <el-button type="primary" @click="submitReject(rejectRef)">确 定</el-button>
    </template>
  </el-dialog>
</template>
