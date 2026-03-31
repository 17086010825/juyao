<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-13 15:50:08
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 14:59:22
 * @FilePath: \juyao-business\src\views\businessSchool\management\lessonList\dialog\MoveMore.vue
 * @Description: 课程管理批量转移
-->
<script lang="ts" setup>
import { ElMessage } from 'element-plus'
import { moveClassStore } from '../store/moveClass'
import { courseManagementSetCourseShift } from '@/api/businessSchool'
import type { FormInstance } from 'element-plus'
const { getModuleOptions, enumObj, dialogState } = moveClassStore()
const emit = defineEmits(['onCancel', 'refresh'])
const form = ref<FormInstance>()

getModuleOptions()
const state = reactive({
  visible: true,
  form: {
    moduleList: [],
    moduleId: '',
    subModuleId: '',
    courseIds: dialogState.tableMove,
  },
})
const onCancel = () => {
  emit('onCancel')
}
const onSubmit = (form) => {
  form.validate((valid, fields) => {
    console.log('classState', dialogState.tableMove)
    courseManagementSetCourseShift(state.form).then(() => {
      ElMessage.success('转移成功')
      emit('onCancel')
      emit('refresh')
    })
  })
}
// 获取主模块，子模块id
watch(
  () => state.form.moduleList,
  (nVal) => {
    const len = nVal.length
    if (len == 1) {
      state.form.moduleId = nVal[0]
    } else {
      state.form.moduleId = nVal[0]
      state.form.subModuleId = nVal[1]
    }
  },
)
</script>
<template>
  <el-dialog
    v-model="state.visible"
    title="转移课程"
    width="480px"
    :before-close="onCancel"
  >
    <div>
      <el-form
        ref="form"
        :model="state.form"
        label-width="100px"
        class="module-form"
      >
        <el-form-item
          label="课程分类"
          prop="moduleList"
          :rules="{ required: true, message: '请选择', trigger: 'change' }"
        >
          <el-cascader
            v-model="state.form.moduleList"
            :options="enumObj.moduleOptions"
            :props="enumObj.props"
          />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onSubmit(form)">提交</el-button>
    </template>
  </el-dialog>
</template>
<style lang="scss" scoped>
:deep(.module-form .el-form-item__label::before) {
  content: '' !important;
}
</style>
