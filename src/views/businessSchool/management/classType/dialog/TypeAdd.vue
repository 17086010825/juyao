<!--
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-06 11:23:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-13 08:46:10
 * @FilePath: \juyao-platform\src\views\businessSchool\management\classType\dialog\TypeAdd.vue
 * @Description: 新增课程类型
-->
<script lang="ts" setup>
import { onMounted, ref } from 'vue'
import { ElMessage } from 'element-plus'
import { collegeModuleGetEditEcho } from '@/api/businessSchool'
import { typeStore } from '../store/index'
import { typeAddStore } from '../store/addDialog'
import type { FormInstance } from 'element-plus'

const { typeState } = typeStore()
const { typeAddState, onCancel, onSubmit } = typeAddStore()
const formRef = ref<FormInstance>()

const rules = {
  moduleName: [
    { required: true, message: '请输入类别名称', trigger: 'blur' },
    { max: 22, message: '最多支持22个字符', trigger: 'blur' },
  ],
}

if (typeState.type === 2) {
  collegeModuleGetEditEcho({ id: typeState.id }).then((res: any) => {
    if (res.code == 200) {
      typeAddState.form = res.data
    }
  })
} else {
  typeAddState.form = {
    moduleName: '',
    moduleDescription: ''
  }
}



</script>
<template>
  <el-dialog v-model="typeAddState.visible" :title="typeState.title" width="480px" :before-close="onCancel"
    destroy-on-close>
    <div>
      <el-form ref="formRef" :model="typeAddState.form" label-width="120px" :rules="rules" class="module-form">
        <el-form-item label="类别名称" prop="moduleName">
          <el-input v-model="typeAddState.form.moduleName" placeholder="请输入类别名称" />
        </el-form-item>
        <el-form-item label="类别描述" prop="moduleDescription">
          <el-input v-model="typeAddState.form.moduleDescription" placeholder="请对该类别下的课程的功能进行描述" />
        </el-form-item>
      </el-form>
    </div>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button :loading="typeAddState.loading" type="primary" @click="onSubmit(formRef)">提交</el-button>
    </template>
  </el-dialog>
</template>
